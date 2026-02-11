import { testimonialData } from "../data";

const Testimonial = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-20 bg-[#F3EAD8] h-100 relative">
      {testimonialData.map((item, id) => (
        <div key={id}>
          <div className=" absolute top-10 left-105">
            <h1 className="text-center text-[33px] text-gray-900 font-medium">
              {item.title}
            </h1>
            <p className="text-center align-items-center text-wrap mt-6 text-gray-850 text-[21px]">
              Everybody is different, which is why we offer styles for <br />
              every body. Lorem ipsum dolor sit amet consectetur <br />
              adipisicing elit. Voluptatum, quidem delectus.
            </p>
            <img
              className="absolute  top-50 left-50"
              src={item.img}
              alt="author"
            />
            <h6 className="text-center text-[13px] text-[#272727] font-[500] mt-12 ml-42">
              {item.name}
            </h6>
            <h6 className="text-center text-[15px] text-[#5f5f5f] font-[500] mt-2 ml-56">
              {item.job}
            </h6>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Testimonial;
