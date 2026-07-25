type TeamMemberCardProps = {
  photo: string;
  name: string;
  role: string;
  bio: string;
  email: string;
  phone: string;
};

export default function TeamMemberCard({ photo, name, role, bio, email, phone }: TeamMemberCardProps) {
  return (
    <div className="bg-white rounded-lg w-full lg:flex-1">
      <img src={photo} alt={name} className="w-full h-88 rounded-lg" />

      <div className="flex flex-col  mt-3 py-5 px-6">
        <div>

          <h4 className="font-semibold text-xl  ">{name}</h4>
          <span className="text-[#C89B3C] text-sm">{role}</span>
          <p className="text-gray-500 mt-4">{bio}</p>
        </div>

        <div className="border-t border-slate-300 mt-12 py-4">
          <div className="">
            <a href={`tel:${phone}`} className="flex">
              <svg  data-slot="icon" fill="none" stroke-width="1.5" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-9 h-6 mr-4 text-[#C89B3C] " >
  <path stroke-linecap="round" stroke-linejoin="round" w-9 h-9 d="M14.25 9.75v-4.5m0 4.5h4.5m-4.5 0 6-6m-3 18c-8.284 0-15-6.716-15-15V4.5A2.25 2.25 0 0 1 4.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.054.902-.417 1.173l-1.293.97a1.062 1.062 0 0 0-.38 1.21 12.035 12.035 0 0 0 7.143 7.143c.441.162.928-.004 1.21-.38l.97-1.293a1.125 1.125 0 0 1 1.173-.417l4.423 1.106c.5.125.852.575.852 1.091V19.5a2.25 2.25 0 0 1-2.25 2.25h-2.25Z"></path>
              </svg>{phone}
            </a>
          </div>
          <div>
            <a href={`mailto:${email}`} className="flex">              
              <svg data-slot="icon" fill="none" stroke-width="1.5" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className=" mx-2 h-7 w-5 mr-7 text-[#C89B3C] font-bold">
  <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"></path>
              </svg>
              {email}

            </a>
          </div>
        </div>
      </div>
    </div>
  );
}