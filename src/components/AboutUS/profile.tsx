import yogeshPortrait from "@/assets/team/yogesh.webp";
import bairavaPortrait from "@/assets/team/bairava-santhosh.webp";
import bharathPortrait from "@/assets/team/bharath.webp";
import danielPortrait from "@/assets/team/dani.webp";
import joelPortrait from "@/assets/team/joel.webp";

const team = [
  {
    name: "Yogesh",
    role: "Assistant Manager",
    description:
      "Supports day-to-day operations, team coordination and project planning to ensure smooth execution of company activities.",
    portrait: { src: yogeshPortrait, width: 900, height: 1082 },
  },
  {
    name: "Bairava Santhosh",
    role: "Assistant Manager",
    description:
      "Assists with task management, internal communication and operational processes to support the company's growth.",
    portrait: { src: bairavaPortrait, width: 900, height: 1200 },
  },
  {
    name: "Bharath",
    role: "Junior Developer",
    description:
      "Contributes to software development, feature implementation and continuous improvement of digital products.",
    portrait: { src: bharathPortrait, width: 900, height: 1200 },
  },
  {
    name: "Daniel",
    role: "Junior Developer",
    description:
      "Supports application development, debugging and software testing to deliver reliable digital solutions.",
    portrait: { src: danielPortrait, width: 900, height: 1200 },
  },
  {
    name: "Joel",
    role: "Junior Developer",
    description:
      "Assists with building and maintaining software features, improving functionality and collaborating with the development team.",
    portrait: { src: joelPortrait, width: 814, height: 1200 },
  },
];

export function MeetOurTeam() {
  return (
    <section
      aria-labelledby="meet-our-team"
      className="bg-background px-4 py-16 text-foreground sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="meet-our-team"
          className="text-center text-3xl font-bold tracking-tight md:text-4xl"
        >
          Meet Our Team
        </h2>
        <ul role="list" className="mt-10 flex flex-wrap justify-center gap-6">
          {team.map(({ name, role, description, portrait }) => (
            <li
              key={name}
              className="w-full max-w-88 overflow-hidden rounded-xl border bg-card text-card-foreground sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-6rem)/5)]"
            >
              <img
                {...portrait}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] h-auto w-full bg-muted object-cover object-top"
              />
              <div className="p-5">
                <h3 className="text-lg font-semibold">{name}</h3>
                <p className="mt-1 text-sm font-medium text-violet dark:text-indigo-300">
                  {role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
