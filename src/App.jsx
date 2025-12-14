import Cards from './components/Cards'

const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    jobOpeningDate: "3 days ago",
    pay: "$85/hr",
    tag1: "Full-time",
    tag2: "Senior Level",
    location: "Menlo Park, USA",
    postName: "React Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    jobOpeningDate: "1 week ago",
    pay: "$60/hr",
    tag1: "Part-time",
    tag2: "Junior Level",
    location: "Bangalore, India",
    postName: "Backend Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    jobOpeningDate: "2 weeks ago",
    pay: "$95/hr",
    tag1: "Full-time",
    tag2: "Senior Level",
    location: "Cupertino, USA",
    postName: "Full Stack Engineer"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    jobOpeningDate: "5 days ago",
    pay: "$80/hr",
    tag1: "Remote",
    tag2: "Mid Level",
    location: "Los Gatos, USA",
    postName: "Frontend Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    jobOpeningDate: "3 weeks ago",
    pay: "$100/hr",
    tag1: "Full-time",
    tag2: "Senior Level",
    location: "Hyderabad, India",
    postName: "Cloud DevOps Engineer"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    jobOpeningDate: "2 days ago",
    pay: "$70/hr",
    tag1: "Hybrid",
    tag2: "Mid Level",
    location: "Seattle, USA",
    postName: "Backend Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/openai.com",
    companyName: "OpenAI",
    jobOpeningDate: "1 week ago",
    pay: "$120/hr",
    tag1: "Full-time",
    tag2: "Senior Level",
    location: "San Francisco, USA",
    postName: "AI Research Engineer"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    jobOpeningDate: "4 days ago",
    pay: "$75/hr",
    tag1: "Full-time",
    tag2: "Mid Level",
    location: "Austin, USA",
    postName: "Software Engineer"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    jobOpeningDate: "6 days ago",
    pay: "$90/hr",
    tag1: "Full-time",
    tag2: "Senior Level",
    location: "Pune, India",
    postName: "Machine Learning Engineer"
  },
  {
    brandLogo: "https://logo.clearbit.com/adobe.com",
    companyName: "Adobe",
    jobOpeningDate: "1 day ago",
    pay: "$65/hr",
    tag1: "Remote",
    tag2: "Junior Level",
    location: "Noida, India",
    postName: "UI/UX Developer"
  }
];

  return (
    <div className='parent'>
      {
        jobOpenings.map(function(elem , idx){
          return <div key={idx}>
            <Cards com={elem.companyName} bl={elem.brandLogo} date={elem.jobOpeningDate} pay={elem.pay} loc={elem.location} t1={elem.tag1} t2={elem.tag2} pn={elem.postName} />

          </div>
        })}
    
    </div>
  )
}

export default App
