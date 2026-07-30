import Link from "next/link";
import Image from "next/image";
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
    <Link href={`/events`} id="event-card">
      <Image
        src={image}
        alt={title}
        width={410}
        height={300}
        className="poster"
      />

      <div className="flex flex-raw gap-2">
        <Image src="/icons/pin.svg" alt="location" width={14} height={14} />
        <p className="">{location}</p>
      </div>

      <p className="title">{title}</p>

      <div className="datetime">
        <div>
          <Image src="/icons/calendar.svg" alt="date" width={14} height={14} />
          <p className="">{date}</p>
        </div>

        <div>
          <Image src="/icons/clock.svg" alt="date" width={14} height={14} />
          <p className="">{time}</p>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
