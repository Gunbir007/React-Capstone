const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-red-900 bg-opacity-50 text-white p-4 rounded-md text-center my-8">
      <p>Error: {message}</p>
    </div>
  );
};

export default ErrorMessage;
