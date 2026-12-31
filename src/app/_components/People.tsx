import React from "react";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import { Dialog } from "radix-ui";

export interface Person {
  id: string;
  name: string;
  imageURL: string;
  qualifications: string;
  position: string;
  biography: string;
}
const PersonCard: React.FC<{ person: Person }> = ({ person }) => {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="m-2 flex w-52 flex-initial flex-col items-center justify-center rounded bg-gray-200 p-2 text-center hover:bg-gray-400">
        {person.imageURL && (
          <div className="inset-0 overflow-hidden rounded-sm object-contain pb-3">
            <Image
              src={person.imageURL}
              width={200}
              height={200}
              alt={person.name}
            />
          </div>
        )}
        <div className="font-bold">
          <ReactMarkdown>
            {`${person.name}, ${person.qualifications}`}
          </ReactMarkdown>
        </div>
        <div className="font-bold">
          <ReactMarkdown>{person.position}</ReactMarkdown>
        </div>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-gray-800/50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 m-4 flex max-h-screen -translate-x-1/2 -translate-y-1/2 flex-col justify-center rounded bg-white p-8 text-blue-900">
          <Dialog.Title className="text-xl font-bold">
            {person.name}
          </Dialog.Title>
          <hr className="my-3 text-gray-300" />
          <Dialog.Description asChild>
            <div className="max-w-prose overflow-x-hidden overflow-y-auto">
              <ReactMarkdown>{person.biography}</ReactMarkdown>
            </div>
          </Dialog.Description>
          <hr className="my-3 text-gray-300" />
          <Dialog.Close asChild>
            <button className="mt-3 place-self-end rounded bg-red-600 p-2 text-white">
              Close
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

const People: React.FC<{ people: Person[] }> = ({ people }) => {
  return (
    <div className="flex flex-row flex-wrap items-start justify-center">
      {people.map((person) => (
        <PersonCard key={person.id} person={person} />
      ))}
    </div>
  );
};

export default People;
