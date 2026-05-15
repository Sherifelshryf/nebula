// Script to add video URLs to all existing questions
// This would be used to programmatically update the question data

const videoUrlsByYear = {
  1958: 'https://www.youtube.com/watch?v=WeA7edXsU40', // NASA Formation
  1962: 'https://www.youtube.com/watch?v=U4PIBzai4L0', // John Glenn
  1969: 'https://www.youtube.com/watch?v=S9HdPiDnPZg', // Apollo 11
  1970: 'https://www.youtube.com/watch?v=ry55--J4_VQ', // Apollo 13
  1975: 'https://www.youtube.com/watch?v=k6JHaBVySTA', // Apollo-Soyuz
  1981: 'https://www.youtube.com/watch?v=OnoNITE-CLc', // First Shuttle
  1986: 'https://www.youtube.com/watch?v=j4JOjcDFtBE', // Challenger
  1990: 'https://www.youtube.com/watch?v=QoIiUW3dSzg', // Hubble
  1996: 'https://www.youtube.com/watch?v=DDU-rZs-Ic4', // ISS Construction
  2003: 'https://www.youtube.com/watch?v=j4JOjcDFtBE', // Columbia
  2011: 'https://www.youtube.com/watch?v=ugHYvo5dsUw', // End of Shuttle
  2015: 'https://www.youtube.com/watch?v=ttXWSKW0rxE', // One Year Mission
  2020: 'https://www.youtube.com/watch?v=xY96v0OIcK4', // Commercial Crew
  2021: 'https://www.youtube.com/watch?v=gm0b_ijaYMQ', // Perseverance
  2022: 'https://www.youtube.com/watch?v=7nT7JGZdPmY'  // James Webb
};

console.log('Video URLs by year:', videoUrlsByYear);