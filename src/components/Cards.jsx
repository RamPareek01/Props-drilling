import { Bookmark} from 'lucide-react'
const Cards = (props) => {
  return (
    <>
      <div className="card">
        <div>
          <div className="top">
          <img src={props.bl} alt="" />
            <button><Bookmark size={15} /> Save</button>
          </div>
         <div className="center">
          <h3>{props.com} <span>{props.date}</span></h3>
          <h2>{props.pn}</h2>
          <div className='tag'>
            <h4>{props.t1}</h4>
            <h4>{props.t2} </h4>
          </div>
         </div>
        </div>
        <div className="bottom">
          <div>
            
              <h3>{props.pay} </h3>
              <h4>{props.loc} </h4>
          </div>  
            <button>Apply Now </button>
          
        </div>
      </div>
      
    </>
  )
}

export default Cards
