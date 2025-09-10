import { FaFacebook, FaInstagram, FaTiktok , FaTwitter, FaPinterest, FaLinkedin  } from "react-icons/fa";

function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-4 text-[20px]">
   <li> <FaFacebook /> </li>
    <li><FaInstagram /></li> 
    <li><FaTiktok /></li>  
    <li><FaTwitter /></li>
    <li><FaPinterest /></li> 
    <li><FaLinkedin /></li>
    </ul>
  )
}

export default SocialLinks