import { PhoneCall, Mail } from "lucide-react";
export const ContactHeader = () => {
    return (
         <div className="flex bg-header md:-mx-20 lg:-mx-20 text-white justify-between p-4">
                        <h1 className="flex justify-between max-w-7xl items-center">
                          <PhoneCall className="w-5 h-5 mx-2"/>
                          +91 81269 78639 |
                           <Mail className="w-5 h-5 mx-2"/>
                           nimantran@gmail.com
                          </h1>
                      </div>
    );
};