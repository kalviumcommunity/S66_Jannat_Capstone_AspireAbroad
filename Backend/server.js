const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const cors = require('cors');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const { Server } = require('socket.io');
const http = require('http');

const MongoURL = process.env.URL;
const PORT = process.env.PORT;

const Australia = require('./routes/AustraliaRoutes');
const Canada = require('./routes/CanadaRoutes');
const UK = require('./routes/UKRoutes');
const USA = require('./routes/USARoutes');
const auth = require('./routes/UserRoutes');
const colleges = require('./routes/CollegesRoutes');
const payment = require('./routes/paypal');
const blog = require('./routes/BlogRouter');
const appointment = require('./routes/Appointment');
const Document = require('./models/documents.model');
const authenticate = require('./middleware/authenticate');
const cloudinary=require('./middleware/cloudinary')
// const cloudinary = require("cloudinary").v2;

// cloudinary.config({
//   api_key:process.env.API_KEY,
//   cloud_name:process.env.CLOUD_NAME,
//   api_secret:process.env.API_SECRET,
// });

// module.exports = cloudinary;

const app = express();


app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "https://jannat-aspireabroad.netlify.app",
    "https://resonant-kangaroo-7b36ee.netlify.app"
  ],
  credentials: true
}));


app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));


app.use(cookieParser());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'AspireAbroad API', timestamp: new Date().toISOString() });
});

app.use('/Australia', Australia);
app.use('/Canada', Canada);
app.use('/USA', USA);
app.use('/UK', UK);
app.use('/', auth);
app.use('/', colleges);
app.use('/', payment);
app.use('/', blog);
app.use('/', appointment);


app.post('/upload-documents', authenticate, async (req, res) => {
  try {
    const { user, visaType, files } = req.body; 
    if (!user || !visaType || !files) {
      return res.status(400).json({ message: 'Missing required data' });
    }

    const uploadedDocs = {};

    for (const docType in files) {
      const base64 = files[docType];
      if (base64) {
        const uploadRes = await cloudinary.uploader.upload(base64, {
          folder: `visa_documents/${visaType}/${user}`,
        });
        uploadedDocs[docType] = uploadRes.secure_url;
      }
    }

    const newDoc = new Document({
      user,
      visaType,
      documents: uploadedDocs,
    });

    await newDoc.save();

    res.status(200).json({ message: 'Documents uploaded successfully', data: newDoc });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: 'Failed to upload documents' });
  }
});

app.put('/update-documents/:docId', authenticate, async (req, res) => {
  try {
    const docId = req.params.docId;
    const { files, visaType } = req.body;  

    if (!files && !visaType) {
      return res.status(400).json({ message: 'No data provided to update' });
    }

    const document = await Document.findById(docId);
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    if (files) {
      for (const docType in files) {
        const base64 = files[docType];
        if (base64) {
          const uploadRes = await cloudinary.uploader.upload(base64, {
            folder: `visa_documents/${visaType || document.visaType}/${document.user}`,
          });
          document.documents[docType] = uploadRes.secure_url;
        }
      }
    }

    if (visaType) {
      document.visaType = visaType;
    }

    await document.save();

    res.status(200).json({ message: 'Document updated successfully', data: document });
  } catch (err) {
    console.error('Error updating document:', err);
    res.status(500).json({ error: 'Failed to update document' });
  }
});

app.get('/user-documents/:userID', authenticate, async (req, res) => {
  try {
    const userId = req.params.userID;
    const documents = await Document.find({ user: userId }).populate('user', '-password');
    res.status(200).json({ documents });
  } catch (err) {
    console.error('Error fetching user documents:', err);
    res.status(500).json({ error: 'Failed to fetch documents' });
  }
});


const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5173",
      "https://jannat-aspireabroad.netlify.app",
      "https://resonant-kangaroo-7b36ee.netlify.app"
    ],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

const getCounselorReply = (text = '') => {
  const q = text.toLowerCase();
  if (q.includes('ielts') || q.includes('pte') || q.includes('toefl') || q.includes('exam')) {
    return 'For most Study & Skilled PR routes, we recommend IELTS 6.5+ (or PTE 58+) for study and CLB 9 / IELTS 8-7-7-7 for Express Entry PR. Try our interactive Exam Prep Studio at /preparation!';
  }
  if (q.includes('document') || q.includes('passport') || q.includes('sop') || q.includes('upload')) {
    return 'You can securely upload and replace your Passport, SOP, Financial Proof, and transcripts anytime in your Document Vault (/profile), and track review milestones on your Dashboard.';
  }
  if (q.includes('fee') || q.includes('cost') || q.includes('pay') || q.includes('price')) {
    return 'Consultation packages start at $10 USD via our Payment Portal (/payment). Completing payment automatically marks Step 2 on your Visa Tracker!';
  }
  if (q.includes('canada') || q.includes('australia') || q.includes('uk') || q.includes('usa') || q.includes('pr')) {
    return 'We specialize in Australia, Canada, UK, and USA across Tourist, Study, Work, and Permanent Residency. Use the Eligibility & CRS Calculator on the Home page or book a 1-on-1 session at /appointment.';
  }
  return 'Thank you for reaching out to AspireAbroad Concierge! A senior immigration advisor has received your inquiry. Meanwhile, you can check your live milestones in /dashboard or book a consultation at /appointment.';
};

io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('send_message', (data) => {
    io.emit('receive_message', data);

    if (data?.sender !== 'Counselor') {
      setTimeout(() => {
        io.emit('receive_message', {
          sender: 'Counselor',
          role: 'Senior Visa Advisor',
          message: getCounselorReply(data?.message),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          topic: data?.topic || 'General',
        });
      }, 650);
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const seedDatabase = require('./seedData');

server.listen(PORT || 3000, async () => {
  try {
    await mongoose.connect(MongoURL);
    console.log("✅ Connected to MongoDB Database");
    await seedDatabase();
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
  }
  console.log(`Server listening on http://localhost:${PORT || 3000}`);
});
