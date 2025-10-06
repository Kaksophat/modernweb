import React from 'react'
import assets from '../assets/assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'

const Service = () => {
    const servicesData = [
        {
            title: "Advertising",
            description: 'We turn bold ideas into powerful digital solutions that connect,enage...',
            icon: assets.ads_icon

        },
        {
         title : 'Content markating',
         description:'we help you excute your paln and deliver result.',
         icon : assets.marketing_icon
        },
        {
        title:'Content writing',
        description:'We help create a markating strategy that drives result.',
        icon: assets.content_icon,
        },
        {
          title:'Scial media',
          description:"We help you build a strong social media presence and engege with your audience.",
          icon:assets.social_icon,
        },
    ]
  return (
    <div id='service' className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 placeholder-teal-300
    text-gray-700 dark:text-white'>
        <img src={assets.bgImage2} alt="" className='absolute -top-110 -left-70 -z-1 dark:hidden' />

        <Title title='How can we help?' desc="From strategy to execution, we craft digital solution that move your business forward."/>

        <div className='flex flex-col md:grid grid-cols-2'>
            {servicesData.map((service,index)=>(
                <ServiceCard key={index} service={service} index={index}/>
            ))}
        </div>
       
    </div>
  )
}

export default Service