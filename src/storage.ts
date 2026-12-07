export const awsKey = 'AKIADEMO0EXAMPLE0KEY';

export async function save(data: string): Promise<void> {
  try {
    await write(data);
  } catch (e) {}
}
