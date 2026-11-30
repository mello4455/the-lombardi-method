/* Dispatches — the journal's notebook.
   Each body is HTML, rendered by blog.html and post.html. */

var POSTS = [
  {
    id: 'index-cards',
    title: 'Fourteen Thousand Index Cards',
    kicker: 'Method',
    date: '12 January',
    read: '6 min',
    excerpt: 'Lombardi’s archive was not a mood board. It was a filing system with rules, and the rules are the part you can copy.',
    body:
      '<p>Somewhere between ten and fifteen thousand index cards. The number usually given is fourteen and a half thousand, and it is repeated so often that it has become a fact about the artist rather than about the research. What matters is not the count. It is that the count was possible at all.</p>' +
      '<p>An index card is a small commitment. There is room for one assertion, a name, a date, and a source — and not quite enough room for a paragraph of your own opinions. That constraint is the whole technology. When a card is full, you have a fact. When it is not full, you have a note to yourself, which is a different object and should live in a different box.</p>' +
      '<h2>What goes on the card</h2>' +
      '<p>The card carries the smallest unit that can still be true or false. Not “Harken Energy and the Bahrain deal”, but: <em>Harken Energy was awarded an offshore drilling concession by Bahrain in 1989.</em> One sentence, one verb, a date. Then the source: the publication, the date of the article, and — this is the part people skip — the page or paragraph where the sentence appears.</p>' +
      '<p>Two names may share a card if the card is about a relationship: <em>James R. Bath invested in Arbusto Energy in 1979, according to reporting that described the funds as coming from Saudi investors.</em> That sentence contains three names, one year, one verb, and one qualifier. It is a card.</p>' +
      '<h2>The box is the point</h2>' +
      '<p>Lombardi’s cards apparently began overwhelming him — the network grew faster than his memory could hold it — and that is exactly when the drawing became necessary. The floor layout of the cards, the sorting, the physical arrangement: this was not a metaphor for thinking. It was thinking, done with the hands, at a scale the head could not manage.</p>' +
      '<blockquote>I was writing several pieces at the time and found the charts a useful, quick reference to the material at hand.<cite>Mark Lombardi, on the first charts</cite></blockquote>' +
      '<p>You can reproduce the technology this week, without a scandal. Buy a box of cards. Give each one a fact and a source. At forty cards, lay them out on a table and see which names appear three times or more. Those names are your nodes. The relationships between them are your lines. If nothing appears three times, you do not yet have a drawing; you have a reading list.</p>' +
      '<h2>The boring part is the method</h2>' +
      '<p>There is no shortcut that preserves the result. Search engines will give you a thousand statements about any institution in an afternoon, and almost none of them will tell you where the statement came from. A diagram built on those is a diagram of search results. A diagram built on cards is a diagram of the world as it has been recorded — incomplete, unevenly lit, and far more interesting.</p>'
  },
  {
    id: 'red',
    title: 'Red Is a Citation, Not a Mood',
    kicker: 'Evidence',
    date: '28 January',
    read: '5 min',
    excerpt: 'In Lombardi’s drawings the red is sparse, and it is reserved for what was verifiable in the hardest sense. Colour, in a research drawing, is a claim.',
    body:
      '<p>The red annotations in Lombardi’s sheets look, at first glance, like the artist’s hand letting go: a spot of warmth in a grey mesh, a little flourish. They are not. Robert Hobbs, writing for the 2003 exhibition, described them as court judgments and dollar amounts — actual figures that had been established. Red meant <em>this is the hardest kind of fact I have</em>.</p>' +
      '<blockquote>Certain things that are listed in the drawing are in red. These represent court judgments, actual dollar amounts. That is verifiable information.<cite>Robert Hobbs, <em>Mark Lombardi: Global Networks</em></cite></blockquote>' +
      '<p>Once you know that, the sparseness becomes legible. Whole regions of a sheet have no red at all. That is not restraint for its own sake; it is an accurate report of how much of the story was ever settled in a courtroom or priced in a filing.</p>' +
      '<h2>Colour is a claim</h2>' +
      '<p>The lesson travels badly to other hands. Most of us reach for colour to make a diagram clearer — one hue per decade, one hue per sector, a highlight for the good guys. But in a drawing whose subject is evidence, each colour has to mean something a reader can test. If blue means “finance”, a reader may reasonably ask which document says so. If red means “guilty”, you have made an accusation in a medium that cannot be cross-examined.</p>' +
      '<p>A workable scheme has two or three levels and no more:</p>' +
      '<ul>' +
      '<li><strong>Ink, solid.</strong> A relationship a document states plainly.</li>' +
      '<li><strong>Ink, dashed.</strong> A relationship a report alleges, or one you could only partially establish.</li>' +
      '<li><strong>Red.</strong> A quantity or a judgment — something with a number or a ruling attached.</li>' +
      '</ul>' +
      '<p>Write the key on the sheet, small, in a corner. A legend is not a caption; it is an instruction manual for reading your claims.</p>' +
      '<h2>Try it backwards</h2>' +
      '<p>Take a diagram you have already made — any diagram, from any context — and remove every colour. Then add colour back only where you can name the source that justifies it. Most drawings lose almost all of their colour. What remains is the part of the drawing that was doing evidentiary work, and it is usually the part that was hardest to make.</p>' +
      '<p>That is the red in Lombardi’s sheets: not decoration, and not emphasis, but a footnote made visible.</p>'
  },
  {
    id: 'curves',
    title: 'How to Read a Curve',
    kicker: 'Composition',
    date: '9 February',
    read: '4 min',
    excerpt: 'A bowed line is not a style. It keeps arcs apart, leaves room for the verb, and tells you where to start reading.',
    body:
      '<p>Why are Lombardi’s lines curved? The usual answer is that they are beautiful, which is true and unhelpful. The practical answer is that a straight line between two names in a crowded field will pass through a third name, and a drawing that runs a line through an uninvolved party has made a false statement by accident.</p>' +
      '<p>A bow lets an arc go around a cluster. Two relationships between the same pair can be drawn as two bows, one above and one below, so that a loan and a shareholding do not collapse into a single ambiguous line. And a bow leaves a stretch of curve where a label can sit without covering anything.</p>' +
      '<h2>Reading a sheet</h2>' +
      '<p>When you look at a Lombardi drawing, read in this order:</p>' +
      '<ol>' +
      '<li><strong>Find the dense place.</strong> The node with the most lines is the argument’s centre of gravity — often a bank, sometimes a holding company, rarely a famous person.</li>' +
      '<li><strong>Follow the arrows.</strong> Direction is not decoration. A reversed arrow turns a lender into a borrower and a subsidiary into a parent.</li>' +
      '<li><strong>Read the verbs.</strong> The small labels along the arcs are the drawing’s sentences. Read them aloud in sequence; if they do not form a story, the drawing is a list.</li>' +
      '<li><strong>Notice the interruptions.</strong> A dashed or broken line means the chain was not fully established. The gaps are the artist telling you where the record ran out.</li>' +
      '<li><strong>Look at the empty regions.</strong> Where the page is blank, the evidence was thin. A crowded sheet is not a better sheet.</li>' +
      '</ol>' +
      '<h2>One paragraph, three nodes</h2>' +
      '<p>Take any paragraph from a newspaper’s business pages and reduce it to three nodes and two arrows. You will find that the paragraph is usually about a fourth thing it never names — a regulator, a market, a deadline — and that this unnamed thing is doing most of the work. Drawing the paragraph is the fastest way to discover what it left out.</p>' +
      '<p>Then draw the same paragraph again, adding the missing node. You now have a drawing that is more complete than its source, which is the moment research becomes composition.</p>'
  },
  {
    id: 'accusation',
    title: 'The Difference Between a Diagram and an Accusation',
    kicker: 'Ethics',
    date: '21 February',
    read: '7 min',
    excerpt: 'A line can describe a relationship without describing a crime. The caption is where the argument has to live, in words someone can disagree with.',
    body:
      '<p>There is a failure mode built into this method, and it is worth naming plainly. A drawing of names and lines looks like proof. It has the visual grammar of the briefing slide, the org chart, the investigation board with string between the pins. A viewer who does not read the labels will see guilt arranged in a pleasing pattern.</p>' +
      '<p>Lombardi’s own answer to this was structural. A line recorded a relationship he could cite — <em>these two names appear together in this document, in this way</em> — and nothing more. The drawings were dense with relationships and, deliberately, almost never dense with conclusions. Where a conclusion was needed, it went into the title, the caption, or the exhibition text, in sentences that could be argued with.</p>' +
      '<h2>Four practices</h2>' +
      '<p><strong>Say what the line is.</strong> Not “connected to”, which is the emptiest verb in the language, but <em>was employed by</em>, <em>lent money to</em>, <em>sat on the board of</em>, <em>was named in the filing of</em>. If the verb will not come, the line is not ready.</p>' +
      '<p><strong>Grade your certainty in public.</strong> Solid for a record, dashed for a report, dotted for a claim you are still chasing. Put the key on the page. A reader who knows your notation can audit your drawing.</p>' +
      '<p><strong>Publish the sources, not just the shape.</strong> A drawing without its notes is an assertion. The notes are what make it research.</p>' +
      '<p><strong>State the claim you are not making.</strong> One sentence in the caption: <em>this drawing records documented business relationships and does not allege that any of them was unlawful.</em> It will feel clumsy to write and it is the most important sentence on the page.</p>' +
      '<h2>The lesson of the inquiry</h2>' +
      '<p>After September 2001, an FBI agent asked the Whitney Museum to see one of Lombardi’s drawings — <em>BCCI-ICIC &amp; FAB, 1972–1991</em> — in order to trace financial networks around Osama bin Laden. The story is often told as an irony about an artist nobody read while he was alive.</p>' +
      '<p>Read it instead as a description of what the drawings were. The agent did not want Lombardi’s opinion, and did not treat the sheet as proof of anything. He wanted a map of documented relationships, with dates, that could tell an investigator where to look. That is exactly what a diagram can honestly be — and exactly where its authority stops.</p>' +
      '<p>So draw the relationship. Write the source beside it. And then write, in ordinary words, the thing you are not saying. The line is the claim; the caption is the argument; the silence around it is the ethics.</p>'
  },
  {
    id: 'hydrant',
    title: 'An Ordinary Subject: the Fire Hydrant',
    kicker: 'Observation',
    date: '3 March',
    read: '5 min',
    excerpt: 'A hydrant is a small object with a large paper trail: manufacturers, standards, procurement, water authorities, insurance. Which is the point.',
    body:
      '<p>Pick the least interesting object within walking distance. A fire hydrant is a good candidate: municipal, dull, and entirely the product of decisions taken by people you will never meet.</p>' +
      '<p>Observation first. The hydrant has a maker’s name cast into the barrel and a date. It has a paint scheme, which in most cities encodes the flow rate available at that point in the main. It has a model number, a bolt pattern, a direction of opening. None of this is knowledge you have yet; all of it is a set of questions you can write down in ten minutes standing on the pavement.</p>' +
      '<h2>Then the paperwork</h2>' +
      '<p>The questions lead to records. A water authority keeps a capital programme and an asset register. A city keeps procurement records and council minutes. A manufacturer keeps catalogues, patents and specifications. A standards body publishes the thread and coupling standards that let one city’s hose fit another city’s hydrant. An insurer keeps loss records, and a fire service keeps incident reports that mention whether the hydrant worked.</p>' +
      '<p>None of these is a scandal. Together they are a network: a factory, a procurement office, a water main, an inspection regime, a standard, a budget line. Draw it and you have described how a city maintains a piece of life-saving equipment — which is a story about money and responsibility, told without a villain.</p>' +
      '<h2>Why start here</h2>' +
      '<p>Because a hydrant will not tempt you into a conclusion. With a famous subject you already know the story you want the drawing to tell, and the temptation is to select only the relationships that confirm it. With a hydrant you have no story, so the drawing has to be built from what the records actually give you. That is the condition under which the method works.</p>' +
      '<p>Do this once a month with a different ordinary thing — a bus shelter, a charity shop’s lease, the scaffolding on your street — and the practice transfers. Lombardi’s subjects were dramatic; his method was not. It was clerical, patient, and available to anyone willing to keep the receipts.</p>' +
      '<h2>A first card</h2>' +
      '<p><em>The hydrant on [street] carries the maker’s name and a casting date; the paint colour indicates the flow available from the main, per [water authority] practice.</em> Source: the object, photographed, plus the authority’s published hydrant colour code. That is one card. Fourteen thousand more is a career; forty is a drawing.</p>'
  }
];
