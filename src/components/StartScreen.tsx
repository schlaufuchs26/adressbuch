type Props = {
  onStart: () => void;
};

export function StartScreen({ onStart }: Props) {
  return (
    <main className="screen start-screen">
      <p className="kicker">Adressbuch</p>
      <h1>Three addresses, one country</h1>
      <p className="lede">
        Every address here is written the way its country writes addresses.
        There is no country name and no flag on the envelope.
      </p>
      <p className="lede">
        Read the postcode&rsquo;s shape, the order of number and street, the
        script and the street words. Eight rounds; three tries in a round pay
        1000, 600 and 300 points. Two hints cost 120 each: the continent and the
        languages.
      </p>
      <button type="button" className="primary big" onClick={onStart}>
        Open the address book
      </button>
    </main>
  );
}
