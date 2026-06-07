import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Employee() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
     const res = await fetch("/web/dataset/call_kw", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  body: JSON.stringify({
    jsonrpc: "2.0",
    method: "call",
    params: {
      model: "hr.employee",
      method: "read",
      args: [[parseInt(id)]],
      kwargs: {
        fields: [
          "name",               
          "work_email",         
       
          "department_id",     
        
          "work_phone",        
      
          "image_128",         
        ],
      },
    },
  }),
});

        const data = await res.json();
        console.log("ALL EMPLOYEE DATA:", JSON.stringify(data.result?.[0], null, 2));

        setEmployee(data.result?.[0]);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, [id]);

  return (
  <div style={{ textAlign: "center", marginTop: 100 }}>
   {employee?.image_128 && (
  <img
    src={`data:image/svg+xml;base64,${employee.image_128}`}
    style={{ width: 100, height: 100, borderRadius: "50%" }}
  />
)}
    <h2>{employee?.name}</h2>
    <p>📧 {employee?.work_email}</p>
    <p>📞 {employee?.work_phone}</p>
   
    <p>🏭 {employee?.company_id?.[1]}</p>
  </div>
);
}