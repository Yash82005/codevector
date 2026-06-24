const prisma = require("../prisma");

const getProducts = async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 20;
    const category = req.query.category;

    const cursorCreatedAt = req.query.cursorCreatedAt;
    const cursorId = req.query.cursorId;

    const where = {};

    if (category) {
      where.category = category;
    }

    if (cursorCreatedAt && cursorId) {
      where.OR = [
        {
          created_at: {
            lt: new Date(cursorCreatedAt),
          },
        },
        {
          created_at: new Date(cursorCreatedAt),
          id: {
            lt: BigInt(cursorId),
          },
        },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: [
        { created_at: "desc" },
        { id: "desc" },
      ],
      take: limit,
    });

    let nextCursor = null;

    if (products.length > 0) {
      const last = products[products.length - 1];

      nextCursor = {
        cursorCreatedAt: last.created_at,
        cursorId: last.id.toString(),
      };
    }

    res.json({
      count: products.length,
      nextCursor,
      products,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

module.exports = { getProducts };