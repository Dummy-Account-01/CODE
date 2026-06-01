export const api = async (adminId: string): Promise<any | null> => {
  try {
    const response = await fetch(
      `http://10.178.228.141:8761/pi-third/portal-base/mapi/adminInfo?adminId=${adminId}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
};