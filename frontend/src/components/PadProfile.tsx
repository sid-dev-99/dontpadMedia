import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

interface PadData {
  link: string;
  content: string;
}

const PadProfile = () => {
  const [data, setData] = useState<PadData[]>([
    { link: 'labexam', content: 'image.png' },
    { link: 'codingassesment', content: 'find the maximum of an array' },
  ]);

  const { padName } = useParams<{ padName: string }>();

  useEffect(() => {
    if (padName) {
      setData((prev) => {
        if (!prev.some((item) => item.link === padName)) {
          return [...prev, { link: padName, content: '' }];
        }
        return prev;
      });
    }
  }, [padName]);

  const renderData = () => {
    return (
      <div className="pt-60 text-5xl flex justify-center items-center text-gray-500">
        {data.map((item, index) =>
          item.link === padName ? (
            <div
              key={index}
              className="pt-10 text-gray-800 flex justify-center text-4xl"
            >
              Found !
            </div>
          ) : null
        )}
      </div>
    );
  };

  return (
    <div>
      {data && renderData()}
      {JSON.stringify(data)}
    </div>
  );
};

export default PadProfile;