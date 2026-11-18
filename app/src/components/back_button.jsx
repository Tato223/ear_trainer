export default function BackButton() {
  return (
    <button className="back-button" onClick={() => window.history.back()}>
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11.7071 4.29289C12.0976 4.68342 12.0976 5.31658 11.7071 5.70711L6.41421 11H20C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13H6.41421L11.7071 18.2929C12.0976 18.6834 12.0976 19.3166 11.7071 19.7071C11.3166 20.0976 10.6834 20.0976 10.2929 19.7071L3.29289 12.707１C3.１0536 １２.５１９６ ３ １２.２６５２ ３ １２C３ １１.７３４８ ３.１０５３６ １１.４８０４ ３.２９２８９ １１.２９２９L１０.２９２９ ４.２９２８９C１０.６８３４ ３.９０２３７ １１.３１６６ ３.９０２３７ １１.７０７１ ４.２９２８９Z"
            fill="#000000"
          ></path>
          {""}
        </g>
      </svg>
      <p>Back</p>
    </button>
  );
}
