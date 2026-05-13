import UserModel from "@/db/model/UserModel";
import errorHandler from "@/helpers/errorHandler";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const response = await UserModel.register(body);
    return Response.json(response, { status: 201 });
  } catch (err) {
    return errorHandler(err);
  }
}
