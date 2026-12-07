export async function save(data: string): Promise<void> {
  await write(data);
}
