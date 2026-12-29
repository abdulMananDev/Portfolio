/** A project's one-line pitch. The payoff sits on a strip of the project's paper. */
export default function Punch({ lines }: { lines: [string, string] }) {
  return (
    <p className="punch">
      <span className="block">{lines[0]} </span>
      <span className="strip">{lines[1]}</span>
    </p>
  );
}
