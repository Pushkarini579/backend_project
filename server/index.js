let express=require('express');
let app=express();
let cors=require('cors');
let mongoose=require('mongoose');
const enquiryRouter = require('./App/routes/web/enquiryRoutes');
require('dotenv').config();
app.use(express.json());
app.use(cors());
app.use('/api/website/enquiry',enquiryRouter);
mongoose.connect(process.env.DBURL).then(()=>{
    console.log("connected to database");
    app.listen(process.env.PORT,()=>{
        console.log("server is running");
    });

}).catch((err)=>{
    console.log(err);
});