const categories = [
  "Music Concert",
  "Cricket Match",
  "Comedy Night",
  "Theatre Show",
  "Food Festival",
  "DJ Party",
  "Startup Summit",
  "Dance Show",
  "Fashion Expo",
  "Tech Meetup",
  "Art Festival",
  "Gaming Tournament",
  "Movie Premiere",
  "Business Seminar",
  "Cultural Fest"
];

const locations = [
  "Hyderabad",
  "Vizag",
  "Bangalore",
  "Chennai",
  "Mumbai",
  "Delhi",
  "Goa",
  "Pune",
  "Kolkata",
  "Jaipur",
  "Ahmedabad",
  "Lucknow"
];

const months = [
  "Jan", "Feb", "Mar", "Apr",
  "May", "Jun", "Jul", "Aug",
  "Sep", "Oct", "Nov", "Dec"
];

const events = Array.from({ length: 1000 }, (_, index) => {
  const id = index + 1;

  return {
    id,
    title: `${categories[index % categories.length]} ${id}`,
    date: `${(id % 28) + 1} ${months[index % months.length]} 2027`,
    location: locations[index % locations.length],
    price: 500 + (id % 50) * 50,
    image: `https://picsum.photos/400/250?random=${id}`
  };
});

export default events;