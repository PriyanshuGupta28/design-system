import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/blueprints/ui/table";

const programmingLanguages = [
  {
    developer: "Odile Marchand",
    extension: ".qs",
    id: "1",
    latestVersion: "R4",
    name: "Quillscript",
    paradigm: "Blended",
    popularity: "Wide",
    releaseYear: "1995",
    typing: "Flexible",
  },
  {
    developer: "Henrik Solvang",
    extension: ".tw",
    id: "2",
    latestVersion: "2.8",
    name: "Tidewater",
    paradigm: "Blended",
    popularity: "Wide",
    releaseYear: "1991",
    typing: "Flexible",
  },
  {
    developer: "Wanjiru Kamau",
    extension: ".emb",
    id: "3",
    latestVersion: "9",
    name: "Emberlang",
    paradigm: "Class-based",
    popularity: "Wide",
    releaseYear: "1995",
    typing: "Strict",
  },
  {
    developer: "Rafael Ortega",
    extension: ".hal",
    id: "4",
    latestVersion: "H12",
    name: "Halcyon",
    paradigm: "Blended",
    popularity: "Wide",
    releaseYear: "1985",
    typing: "Strict",
  },
  {
    developer: "Linnea Strand",
    extension: ".mrl",
    id: "5",
    latestVersion: "1.6",
    name: "Marlow",
    paradigm: "Blended",
    popularity: "Niche",
    releaseYear: "1995",
    typing: "Flexible",
  },
];

export default function Table09() {
  return (
    <div>
      <div className="overflow-hidden rounded-md border bg-background">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="h-9 py-2">Member</TableHead>
              <TableHead className="h-9 py-2">Debut Year</TableHead>
              <TableHead className="h-9 py-2">Author</TableHead>
              <TableHead className="h-9 py-2">Types</TableHead>
              <TableHead className="h-9 py-2">Style</TableHead>
              <TableHead className="h-9 py-2">Suffix</TableHead>
              <TableHead className="h-9 py-2">Current Release</TableHead>
              <TableHead className="h-9 py-2">Adoption</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {programmingLanguages.map((language) => (
              <TableRow key={language.id}>
                <TableCell className="py-2 font-medium">
                  {language.name}
                </TableCell>
                <TableCell className="py-2">{language.releaseYear}</TableCell>
                <TableCell className="py-2">{language.developer}</TableCell>
                <TableCell className="py-2">{language.typing}</TableCell>
                <TableCell className="py-2">{language.paradigm}</TableCell>
                <TableCell className="py-2">{language.extension}</TableCell>
                <TableCell className="py-2">{language.latestVersion}</TableCell>
                <TableCell className="py-2">{language.popularity}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <p className="mt-4 text-center text-muted-foreground text-sm">
        Compact rows
      </p>
    </div>
  );
}
