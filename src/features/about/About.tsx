import Header from '../structure/Header';

function About() {
   return (
      <div id="about" className="mt-24">
         <Header text="About" />
         <div className="text-primary text-lg roboto-light p-3">
            I started my tech journey working my way up and eventually leading a
            small company's IT initiatives. While working on one fateful project
            a simple though struck me: "This software is really bad... I bet I
            could do better". This, it would turn out, would be the impetus for
            me to pick up my first book about software engineering and enter
            this wonderful world of digital crafting. Today, I’m a full-stack
            engineer with a decade of experience and I love what I do and the
            exciting future ahead.
         </div>
      </div>
   );
}
export default About;
