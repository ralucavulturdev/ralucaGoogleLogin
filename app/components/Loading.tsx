export const Loading = () => {
  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-50'>
      <div className='text-center'>
        <div className='w-12 h-12 border-4 border-gray-300 border-t-[#4285f4] rounded-full animate-spin mx-auto mb-4'></div>
        <p className='text-gray-600'>Loading... ⏳</p>
      </div>
    </div>
  );
};
