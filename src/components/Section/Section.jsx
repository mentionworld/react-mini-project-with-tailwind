import Navbar from './Navbar'
import PageContent from './PageContent'

const Section = (props) => {
  return (
    <div className='h-screen w-full '>
        <Navbar />
        <PageContent users={props.users} />
    </div>
  )
}

export default Section
