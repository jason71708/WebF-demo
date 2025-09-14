import { useState, useEffect } from "react";

export function Welcome() {
  const [count, setCount] = useState(0);
  const [otherCount, setOtherCount] = useState(0);
  const hint = 'Hello World';

  const handleClick = () => {
    setCount(count + 1);
  };

  const handleOtherClick = () => {
    setOtherCount(otherCount + 1);
  };

  useEffect(() => {
    console.log(count, hint);
  }, [count, hint]);

  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
        <header className="flex flex-col items-center gap-9">
          <div className="w-[500px] max-w-[100vw] p-4">
            Hello World
          </div>
          <button onClick={handleClick} style={{ border: '1px solid red' }}>Click me {count}</button>
          <button onClick={handleOtherClick} style={{ border: '1px solid blue' }}>Click me {otherCount}</button>
        </header>
        <div className="max-w-[300px] w-full space-y-6 px-4">
          <nav className="rounded-3xl border border-gray-200 p-6 dark:border-gray-700 space-y-4">
            <p className="leading-6 text-gray-700 dark:text-gray-200 text-center">
              What&apos;s next?
            </p>
            <ul>
              {resources.map(({ text }) => (
                <li key={text}>
                  <div
                    className="group flex items-center gap-3 self-stretch p-3 leading-normal text-blue-700 hover:underline dark:text-blue-500"
                  >
                    {text}
                  </div>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit ea magnam necessitatibus illo voluptatibus doloribus quisquam, recusandae error eos consectetur incidunt nostrum fugiat architecto accusantium quibusdam. Dolor, commodi iusto maxime libero autem corrupti excepturi neque consectetur eos quod, quibusdam sint quaerat dolores. Magni itaque perspiciatis quos asperiores veritatis facilis corrupti.</p>
      </div>
    </main>
  );
}

const resources = [
  {
    text: "React Router Docs"
  },
  {
    text: "Join Discord"
  },
  {
    text: "Something else"
  },
  {
    text: "Feature 1"
  },
  {
    text: "Feature 2"
  },
  {
    text: "Feature 3"
  }
];
