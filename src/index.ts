let title: string = "Murder on the Orient Express";
let author: string = "Agatha Christie";
let isAvailable: boolean = true;

function getBookInfo(title: string,author: string): string{
    return `${title} — ${author}`;
}

const getAvailabilityMessage = (isAvailable: boolean): string => {
  return isAvailable ? "Available" : "Not Available";
};

console.log(getBookInfo(title, author));
console.log(getAvailabilityMessage(true));
console.log(getAvailabilityMessage(false));