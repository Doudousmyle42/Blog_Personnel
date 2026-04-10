import Joi from 'joi';

// AUTHENTIFICATION

const registerSchema = Joi.object({
  fullName: Joi.string().min(3).max(100).required().messages({
    'string.empty': 'Le nom complet est requis',
    'string.min': 'Le nom doit contenir au moins 3 caractères',
    'string.max': 'Le nom ne doit pas dépasser 100 caractères'
  }),
  username: Joi.string().lowercase().alphanum().min(3).max(30).required().messages({
    'string.empty': "Le nom d'utilisateur est requis",
    'string.alphanum': 'Le username ne doit contenir que des lettres et chiffres',
    'string.min': 'Le username doit contenir au moins 3 caractères',
    'string.max': 'Le username ne doit pas dépasser 30 caractères'
  }),
  email: Joi.string().email().required().messages({
    'string.empty': "L'email est requis",
    'string.email': 'Email invalide'
  }),
  password: Joi.string().min(6).max(50).required().messages({
    'string.empty': 'Le mot de passe est requis',
    'string.min': 'Le mot de passe doit contenir au moins 6 caractères'
  })
});

const loginSchema = Joi.object({
  username: Joi.string().required().messages({
    'string.empty': "Le nom d'utilisateur est requis"
  }),
  password: Joi.string().required().messages({
    'string.empty': 'Le mot de passe est requis'
  })
});

const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string().required().messages({
    'string.empty': 'Le refresh token est requis'
  })
});

// UTILISATEURS

const updateProfileSchema = Joi.object({
  fullName: Joi.string().min(3).max(100).optional().messages({
    'string.min': 'Le nom doit contenir au moins 3 caractères',
    'string.max': 'Le nom ne doit pas dépasser 100 caractères'
  }),
  username: Joi.string().lowercase().alphanum().min(3).max(30).optional().messages({
    'string.alphanum': 'Le username ne doit contenir que des lettres et chiffres',
    'string.min': 'Le username doit contenir au moins 3 caractères',
    'string.max': 'Le username ne doit pas dépasser 30 caractères'
  }),
  bio: Joi.string().max(500).optional().allow('').messages({
    'string.max': 'La bio ne doit pas dépasser 500 caractères'
  }),
  profileImage: Joi.string().uri().optional().allow(null, '').messages({
    'string.uri': "L'URL de l'image est invalide"
  })
});

// ARTICLES

const createArticleSchema = Joi.object({
  title: Joi.string().min(5).max(200).required().trim().messages({
    'string.empty': 'Le titre est requis',
    'string.min': 'Le titre doit contenir au moins 5 caractères',
    'string.max': 'Le titre ne doit pas dépasser 200 caractères'
  }),
  content: Joi.string().min(10).required().messages({
    'string.empty': 'Le contenu est requis',
    'string.min': 'Le contenu doit contenir au moins 10 caractères'
  }),
  isPublic: Joi.boolean().optional().default(true),
  allowComments: Joi.boolean().optional().default(true)
});

const updateArticleSchema = Joi.object({
  title: Joi.string().min(5).max(200).optional().trim().messages({
    'string.min': 'Le titre doit contenir au moins 5 caractères',
    'string.max': 'Le titre ne doit pas dépasser 200 caractères'
  }),
  content: Joi.string().min(10).optional().messages({
    'string.min': 'Le contenu doit contenir au moins 10 caractères'
  }),
  isPublic: Joi.boolean().optional(),
  allowComments: Joi.boolean().optional()
});

// COMMENTAIRES

const createCommentSchema = Joi.object({
  text: Joi.string().min(1).max(500).required().trim().messages({
    'string.empty': 'Le commentaire ne peut pas être vide',
    'string.max': 'Le commentaire ne doit pas dépasser 500 caractères'
  })
});

// MIDDLEWARE DE VALIDATION

const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    const messages = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message
    }));
    return res.status(400).json({
      message: 'Erreur de validation',
      code: 'VALIDATION_ERROR',
      errors: messages
    });
  }

  req.body = value;
  next();
};

// Middlewares pré-configurés
const validateRegister = validate(registerSchema);
const validateLogin = validate(loginSchema);
const validateRefreshToken = validate(refreshTokenSchema);
const validateUpdateProfile = validate(updateProfileSchema);
const validateCreateArticle = validate(createArticleSchema);
const validateUpdateArticle = validate(updateArticleSchema);
const validateCreateComment = validate(createCommentSchema);

export {
  validate,
  validateRegister,
  validateLogin,
  validateRefreshToken,
  validateUpdateProfile,
  validateCreateArticle,
  validateUpdateArticle,
  validateCreateComment
};
