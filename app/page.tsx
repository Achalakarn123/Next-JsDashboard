import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
// Import the centralized array containing your 6 sequential events
import { events } from "@/lib/constants";

const Page = () => {
  return (
    <section id="home" className="flex flex-col items-center justify-center min-h-[75vh] py-16 text-center">
      <h1> 
        The Hub for Every Dev <br /> 
        Event You Can't Miss 
      </h1>
      
      <p className="subheading max-w-2xl mx-auto"> 
        Hackathons, Meetups, and Conferences, All in One Place 
      </p>
      
      <ExploreBtn />
      
      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events flex flex-wrap gap-6 justify-center list-none p-0">
          {/* Loop through all 6 constants events dynamically */}
          {events.map((event) => (
            <li key={event.id}>
              {/* Added missing props required by EventCard */}
              <EventCard 
                title={event.title} 
                image={event.image} 
                slug={event.slug}
                location={event.location}
                date={event.date}
                time={event.time}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Page;
