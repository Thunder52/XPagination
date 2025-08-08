import { useState,useEffect } from "react";
import "./App.css";

const maxPage=10;
function App() {
  const [data, setData] = useState([]);
  const [currData, setCurrData] = useState([]);
  const [currPage, setcurrPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

      const getData=async()=>{
      try {
        const res=await fetch('https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json');
        const resData=await res.json();
        setData(resData);
      } catch (error) {
        alert('failed to fetch data');
        console.error(error);
      }
    }

    useEffect(()=>{
      getData();
    },[]);

  useEffect(() => {
  const startIdx = (currPage - 1) * maxPage;
  const endIdx = Math.min(currPage * maxPage, data.length);
  setCurrData(data.slice(startIdx, endIdx));
  setTotalPages(Math.ceil(data.length / maxPage));
}, [currPage, data]);

    useEffect(()=>{
        if(totalPages<currPage && currPage>1){
            setcurrPage((prev)=>prev-1);
        }
    },[totalPages]);

    const handlePrev=()=>{
      if(currPage>1){
        setcurrPage((prev)=>prev-1);

      }
    }
    const handleNext=()=>{
        if(totalPages!=currPage){
            setcurrPage((prev)=>prev+1);
        }
    }
  return (
    <div className="container">
      <h1>Employee Data Table</h1>
      <div className="tableContainer">
        <table>
          <thead>
          <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          </tr>
          </thead>
          <tbody>
          {currData.map((entry)=>(
            <tr key={entry.id}>
              <td>{entry.id}</td>
              <td>{entry.name}</td>
              <td>{entry.email}</td>
              <td>{entry.role}</td>
            </tr>
          ))}
          </tbody>
        </table>
        </div>
        <div className="pagination">
          <button disabled={currPage===1?true:false} onClick={handlePrev}>Previous</button>
          <p>{currPage}</p>
          <button disabled={currPage===totalPages?true:false} onClick={handleNext}>Next</button>
        </div>
    </div>
  );
}

export default App;
