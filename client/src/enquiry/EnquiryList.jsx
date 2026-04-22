import React from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableHeadCell,
  TableBody,
  TableCell,
} from "flowbite-react";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
export function EnquiryList({ data,getAllEnquiry,Swal,setFormData }) {
  let deleteRow=(delid)=>{
     Swal.fire({
      title:"DO you want to delete this enquiry ?",
      showCancelButton:true,
      confirmButtonText:'Yes',
      showDenyButton:true,
      
      }).then((res)=>{
        if(res.isConfirmed){
          axios.delete(`http://localhost:5000/api/website/enquiry/delete/${delid}`)
        .then((res)=>{
        toast.success('Enquiry Deleted');
        getAllEnquiry()
        })
          Swal.fire('Enquiry Deleted Successfully', '', 'success')
        } else if(res.isDenied){
          Swal.fire('Enquiry is not deleted', '', 'info')
        } 
      });
    
    
  }
  let editRow=(editid)=>{
    
    axios.get(`http://localhost:5000/api/website/enquiry/single/${editid}`)
    .then((res)=>{
      let data=res.data;
      setFormData(data.enquiry);
    })
  }
  
  return (
    
    <div className="bg-gray-200 p-4">
      <h2 className="text-[20px] font-bold mb-4">Enquiry List</h2>

      <div className="overflow-x-auto">
        <Table className="w-full text-sm text-left border border-gray-300">
          

          <TableHead className="bg-gray-200">
            <TableRow>
              <TableHeadCell>S.NO</TableHeadCell>
              <TableHeadCell>Name</TableHeadCell>
              <TableHeadCell>Email</TableHeadCell>
              <TableHeadCell>Phone</TableHeadCell>
              <TableHeadCell>Message</TableHeadCell>
              <TableHeadCell>Action</TableHeadCell>
              <TableHeadCell>Action</TableHeadCell>
            </TableRow>
          </TableHead>


          <TableBody className="divide-y">
            
            {data.length >= 1 ? (
              data.map((item, index) => (
                <TableRow key={index} className="even:bg-gray-100">
                  
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.message}</TableCell>

                  <TableCell>
                    <button  className="bg-blue-500 text-white px-4 py-2 rounded-md" onClick={()=>editRow(item._id)}>
                      Edit
                    </button>
                  </TableCell>
                  <TableCell>
                    <button onClick={()=>deleteRow(item._id)} className="bg-red-500 text-white px-4 py-2 rounded-md ">
                      Delete
                    </button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center" >
                  No Data Found
                </TableCell>
              </TableRow>
            )}

          </TableBody>
        </Table>
      </div>
    </div>
  );
}