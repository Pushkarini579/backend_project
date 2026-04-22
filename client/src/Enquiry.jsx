import React,{ useState,useEffect } from "react";
import { TextInput } from "flowbite-react";
import { Button } from "flowbite-react";
import { Textarea } from "flowbite-react";
import { EnquiryList } from "./enquiry/EnquiryList";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import Swal from 'sweetalert2/dist/sweetalert2.js'

export default function Enquiry() {

  let [enquiryList,setEnquiryList]=useState([])
  let[formData,setFormData]=useState({
    name:'',
    email:'',
    phone:'',
    message:'',
    _id:''
  })
  
  let saveEnquiry = (e) => {
  e.preventDefault();
  console.log("FORM SUBMITTED "); 
  console.log(e.target.elements);

  //let formData = {
    //name: e.target.name.value,
    //email: e.target.email.value,
    //phone: e.target.phone.value,
    //message: e.target.message.value,
  //};
  if(formData._id){
    axios.put(`http://localhost:5000/api/website/enquiry/update/${formData._id}`, formData)
    .then((res) => {  
      toast.success('Enquiry Updated Successfully')
      setFormData({
        name:'',
        email:'',
        phone:'',
        message:'',
        _id:''
      });
      getAllEnquiry();
    }).catch((err)=>{
        console.log(err);
    })
  }
  else{
  axios
    .post("http://localhost:5000/api/website/enquiry/insert", formData)
    .then((res) => {
      console.log(res.data);
      toast.success('Enquiry Saved Successfully')
      setFormData({
        name:'',
        email:'',
        phone:'',
        message:''
      });
      getAllEnquiry();
    }).catch((err)=>{
        console.log(err);
    })
}
  }
let getAllEnquiry=()=>{
    axios.get('http://localhost:5000/api/website/enquiry/view')
    .then((res)=>{
      return res.data
    })
    .then((finalData)=>{
        if(finalData.status==1){
          setEnquiryList(finalData.enquiryList)
        }
    })
}
let getValue=(e)=>{
  let inputname=e.target.name;
  let inputValue=e.target.value;
  let oldData={...formData}
  oldData[inputname]=inputValue;
  setFormData(oldData);
  console.log(inputname);
}
useEffect(()=>{
    getAllEnquiry()
  },[])
  return (
    <div>
      <ToastContainer/>
      <h1 className="text-[40px] text-center py-6 font-bold"> User Enquiry</h1>
      <div className="grid grid-cols-[30%_auto] gap-10 ">
        <div className="bg-gray-200  p-4">
          <h2 className="text-[20px] font-bold">Enquiry Form</h2>
          <form action="" onSubmit={saveEnquiry}>
            
            <div className="py-3">
              <label htmlFor="name">Your Name</label>
              <TextInput id="name" name="name" value={formData.name} onChange={getValue} autoComplete="name" required />
            </div>

            <div className="py-3">
              <label htmlFor="email">Your Email</label>
              <TextInput
                id="email"
                name="email"
                value={formData.email}
                onChange={getValue}
                autoComplete="email"
                required
              />
            </div>

            <div className="py-3">
              <label htmlFor="phone">Your Phone</label>
              <TextInput id="phone" name="phone"  value={formData.phone} autoComplete="tel"  onChange={getValue} required />
            </div>

            <div className="py-3">
              <label htmlFor="message">Your Message</label>
              <Textarea id="message" name="message"   value={formData.message} autoComplete="msg" onChange={getValue} rows={4} required />
            </div>

            <div className="py-3">
              <Button type="submit" className="w-[100%]">
                {formData._id ? "Update Enquiry" : "Save Enquiry"}
              </Button>
            </div>
          </form>
        </div>
        <EnquiryList data={enquiryList} getAllEnquiry={getAllEnquiry} Swal={Swal} setFormData={setFormData} />
      </div>
    </div>
  )
}
