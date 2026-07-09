import { Request, Response } from 'express';

class UserController {
  async me(req: Request, res: Response) {
    return res.json({
      user: req.user,
    });
  }
}

export default new UserController();
