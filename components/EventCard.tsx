import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

const EventCard = ({ title, image, slug, location, date, time }: Props) => {
  return (
    <Link href={`/events/${slug}`} id="event-card" className="block max-w-[410px]">
      {/* Poster Image */}
      <Image src={image} alt={title} width={410} height={300} className="poster w-full object-cover rounded-xl"/>
      
      <div className="mt-4 flex flex-col gap-2 text-left">
        
         <div className="flex flex-row items-center gap-2">
          <Image src="/icons/pin.svg" alt="location" width={14} height={14}/>
          <p className="text-sm">{location}</p>
        </div>
        
        <p className="title text-xl font-semibold">{title}</p>
        
         <div className="datetime flex flex-row items-center gap-4 text-sm">
          <div className="flex flex-row items-center gap-1.5">
            <Image src="/icons/calendar.svg" alt="date" width={14} height={14}/>
            <p>{date}</p>
          </div>
          <div className="flex flex-row items-center gap-1.5">
            <Image src="/icons/clock.svg" alt="time" width={14} height={14}/>
            <p>{time}</p>
          </div>
        </div>

      </div>
    </Link>
  );
};

export default EventCard;
