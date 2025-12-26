import { PhoneCall, Mail } from "lucide-react";
export const ContactHeader = () => {
    return (
         <div className="flex bg-header text-xs md:lg:text-lg text-white overflow-x-hidden justify-between p-4">
                        <h1 className="flex justify-between max-w-6xl items-center">
                          <PhoneCall className="w-5 h-5 mx-2"/>
                          +91 81269 78639 |
                           <Mail className="w-5 h-5 mx-2"/>
                           nimantranhomestay@gmail.com
                          </h1>
                      </div>
    );
};