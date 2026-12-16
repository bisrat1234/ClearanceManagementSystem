const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Clearance Management System API',
      version: '1.0.0',
      description:
        'REST API for Debre Markos University Student Clearance Management System. ' +
        'All protected endpoints require a Bearer JWT token obtained from POST /api/auth/login.',
    },
    servers: [{ url: 'http://localhost:5000', description: 'Development server' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        // ── Auth ────────────────────────────────────────────────────────────
        LoginRequest: {
          type: 'object',
          required: ['username', 'password'],
          properties: {
            username: { type: 'string', example: 'john_doe' },
            password: { type: 'string', format: 'password', example: 'secret123' },
          },
        },
        LoginResponse: {
          type: 'object',
          properties: {
            token: { type: 'string' },
            user: { $ref: '#/components/schemas/UserPublic' },
          },
        },
        RegisterRequest: {
          type: 'object',
          required: ['username', 'password', 'name', 'email', 'role'],
          properties: {
            username: { type: 'string' },
            password: { type: 'string', format: 'password' },
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            role: { type: 'string', enum: ['student', 'teacher', 'approver', 'admin'] },
            department: { type: 'string' },
            program: { type: 'string' },
            studentId: { type: 'string' },
            approverType: { type: 'string' },
          },
        },
        ForgotPasswordRequest: {
          type: 'object',
          required: ['email'],
          properties: { email: { type: 'string', format: 'email' } },
        },
        VerifyResetCodeRequest: {
          type: 'object',
          required: ['email', 'code'],
          properties: {
            email: { type: 'string', format: 'email' },
            code: { type: 'string', example: '123456' },
          },
        },
        ResetPasswordRequest: {
          type: 'object',
          required: ['email', 'code', 'newPassword'],
          properties: {
            email: { type: 'string', format: 'email' },
            code: { type: 'string' },
            newPassword: { type: 'string', format: 'password' },
          },
        },

        // ── User ────────────────────────────────────────────────────────────
        UserPublic: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            username: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            role: { type: 'string', enum: ['student', 'teacher', 'approver', 'admin'] },
            department: { type: 'string' },
            program: { type: 'string' },
            studentId: { type: 'string' },
            approverType: { type: 'string' },
            status: { type: 'string', enum: ['active', 'blocked'] },
          },
        },
        UpdateProfileRequest: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            department: { type: 'string' },
            program: { type: 'string' },
          },
        },
        ChangePasswordRequest: {
          type: 'object',
          required: ['currentPassword', 'newPassword'],
          properties: {
            currentPassword: { type: 'string', format: 'password' },
            newPassword: { type: 'string', format: 'password' },
          },
        },
        CreateUserRequest: {
          type: 'object',
          required: ['username', 'password', 'name', 'email', 'role'],
          properties: {
            username: { type: 'string' },
            password: { type: 'string', format: 'password' },
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            role: { type: 'string', enum: ['student', 'teacher', 'approver', 'admin'] },
            department: { type: 'string' },
            program: { type: 'string' },
            studentId: { type: 'string' },
            approverType: { type: 'string' },
          },
        },
        UpdateUserStatusRequest: {
          type: 'object',
          required: ['status'],
          properties: {
            status: { type: 'string', enum: ['active', 'blocked'] },
          },
        },

        // ── Clearance Request ────────────────────────────────────────────────
        Approval: {
          type: 'object',
          properties: {
            approver: { type: 'string' },
            action: { type: 'string', enum: ['approved', 'rejected'] },
            comment: { type: 'string' },
            timestamp: { type: 'string', format: 'date-time' },
          },
        },
        ClearanceRequest: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            studentId: { type: 'string' },
            studentName: { type: 'string' },
            department: { type: 'string' },
            program: { type: 'string' },
            type: { type: 'string', enum: ['termination', 'idReplacement'] },
            reason: { type: 'string' },
            programType: { type: 'string' },
            programMode: { type: 'string' },
            documents: { type: 'array', items: { type: 'string' } },
            status: {
              type: 'string',
              enum: ['pending', 'certificate_ready', 'rejected', 'cancelled'],
            },
            currentStep: { type: 'integer' },
            approvalSequence: { type: 'array', items: { type: 'string' } },
            approvals: { type: 'array', items: { $ref: '#/components/schemas/Approval' } },
            submittedAt: { type: 'string', format: 'date-time' },
          },
        },
        SubmitRequestBody: {
          type: 'object',
          required: ['type', 'reason', 'programType', 'programMode'],
          properties: {
            type: { type: 'string', enum: ['termination', 'idReplacement'] },
            reason: { type: 'string' },
            programType: { type: 'string', example: 'undergraduate' },
            programMode: { type: 'string', example: 'regular' },
            documents: { type: 'array', items: { type: 'string' } },
          },
        },
        ApproveRequestBody: {
          type: 'object',
          required: ['action'],
          properties: {
            action: { type: 'string', enum: ['approved', 'rejected'] },
            comment: { type: 'string', description: 'Required when action is rejected' },
          },
        },
        ReassignRequestBody: {
          type: 'object',
          required: ['newApprover'],
          properties: { newApprover: { type: 'string', example: 'Department Head' } },
        },

        // ── Registration ─────────────────────────────────────────────────────
        Registration: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            username: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            role: { type: 'string' },
            department: { type: 'string' },
            program: { type: 'string' },
            studentId: { type: 'string' },
            approverType: { type: 'string' },
            status: { type: 'string', enum: ['pending', 'approved', 'rejected'] },
            submittedAt: { type: 'string', format: 'date-time' },
          },
        },
        RegistrationActionBody: {
          type: 'object',
          required: ['action'],
          properties: {
            action: { type: 'string', enum: ['approved', 'rejected'] },
            comment: { type: 'string' },
          },
        },

        // ── Admin / Misc ─────────────────────────────────────────────────────
        AdminStats: {
          type: 'object',
          properties: {
            totalRequests: { type: 'integer' },
            pendingRequests: { type: 'integer' },
            approvedRequests: { type: 'integer' },
            rejectedRequests: { type: 'integer' },
            totalUsers: { type: 'integer' },
            requestsByType: {
              type: 'object',
              properties: {
                termination: { type: 'integer' },
                idReplacement: { type: 'integer' },
              },
            },
            averageProcessingTime: { type: 'string' },
          },
        },
        WorkflowUpdateBody: {
          type: 'object',
          required: ['type', 'program', 'sequence'],
          properties: {
            type: { type: 'string', enum: ['termination', 'idReplacement'] },
            program: { type: 'string', example: 'undergraduate-regular' },
            sequence: {
              type: 'array',
              items: { type: 'string' },
              example: ['Academic Advisor', 'Department Head', 'Registrar'],
            },
          },
        },
        SettingsUpdateBody: {
          type: 'object',
          required: ['section', 'settings'],
          properties: {
            section: { type: 'string', example: 'email' },
            settings: { type: 'object' },
          },
        },
        AuditLog: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            action: { type: 'string' },
            user: { type: 'string' },
            details: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        MessageResponse: {
          type: 'object',
          properties: { message: { type: 'string' } },
        },
        ErrorResponse: {
          type: 'object',
          properties: { message: { type: 'string' } },
        },
      },
    },
    security: [{ bearerAuth: [] }],

    // ── Path definitions ────────────────────────────────────────────────────
    paths: {
      // AUTH
      '/api/auth/login': {
        post: {
          tags: ['Auth'],
          summary: 'Login',
          security: [],
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } } },
          },
          responses: {
            200: { description: 'JWT token and user data', content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginResponse' } } } },
            401: { description: 'Invalid credentials', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
            403: { description: 'Account blocked', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          },
        },
      },
      '/api/auth/register': {
        post: {
          tags: ['Auth'],
          summary: 'Register (pending admin approval)',
          security: [],
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/RegisterRequest' } } },
          },
          responses: {
            201: { description: 'Registration submitted', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            400: { description: 'Username already exists' },
          },
        },
      },
      '/api/auth/forgot-password': {
        post: {
          tags: ['Auth'],
          summary: 'Request password reset code',
          security: [],
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ForgotPasswordRequest' } } },
          },
          responses: {
            200: { description: 'Reset code sent to email', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            404: { description: 'Email not found' },
          },
        },
      },
      '/api/auth/verify-reset-code': {
        post: {
          tags: ['Auth'],
          summary: 'Verify password reset code',
          security: [],
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/VerifyResetCodeRequest' } } },
          },
          responses: {
            200: { description: 'Code verified', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            400: { description: 'Invalid or expired code' },
          },
        },
      },
      '/api/auth/reset-password': {
        post: {
          tags: ['Auth'],
          summary: 'Reset password with verified code',
          security: [],
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ResetPasswordRequest' } } },
          },
          responses: {
            200: { description: 'Password reset successfully', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            400: { description: 'Invalid or expired code' },
          },
        },
      },

      // USER
      '/api/user/profile': {
        get: {
          tags: ['User'],
          summary: 'Get own profile',
          responses: {
            200: { description: 'User profile', content: { 'application/json': { schema: { $ref: '#/components/schemas/UserPublic' } } } },
            404: { description: 'User not found' },
          },
        },
        put: {
          tags: ['User'],
          summary: 'Update own profile',
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/UpdateProfileRequest' } } },
          },
          responses: {
            200: { description: 'Updated user', content: { 'application/json': { schema: { $ref: '#/components/schemas/UserPublic' } } } },
          },
        },
      },
      '/api/user/password': {
        put: {
          tags: ['User'],
          summary: 'Change own password',
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ChangePasswordRequest' } } },
          },
          responses: {
            200: { description: 'Password updated', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            400: { description: 'Current password is incorrect' },
          },
        },
      },

      // CLEARANCE REQUESTS
      '/api/requests': {
        get: {
          tags: ['Clearance Requests'],
          summary: 'List clearance requests (scoped to role)',
          parameters: [
            { name: 'search', in: 'query', schema: { type: 'string' } },
            { name: 'searchBy', in: 'query', schema: { type: 'string', enum: ['studentName', 'department', 'program', 'reason', 'id'] } },
            { name: 'status', in: 'query', schema: { type: 'string', enum: ['all', 'pending', 'certificate_ready', 'rejected', 'cancelled'] } },
            { name: 'type', in: 'query', schema: { type: 'string', enum: ['all', 'termination', 'idReplacement'] } },
            { name: 'dateFrom', in: 'query', schema: { type: 'string', format: 'date' } },
            { name: 'dateTo', in: 'query', schema: { type: 'string', format: 'date' } },
          ],
          responses: {
            200: { description: 'Array of requests', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/ClearanceRequest' } } } } },
          },
        },
        post: {
          tags: ['Clearance Requests'],
          summary: 'Submit a clearance request (student / teacher)',
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/SubmitRequestBody' } } },
          },
          responses: {
            201: { description: 'Request created', content: { 'application/json': { schema: { $ref: '#/components/schemas/ClearanceRequest' } } } },
            403: { description: 'Only students and teachers can submit requests' },
          },
        },
      },
      '/api/requests/with-files': {
        post: {
          tags: ['Clearance Requests'],
          summary: 'Submit a clearance request with file attachments (multipart)',
          requestBody: {
            required: true,
            content: {
              'multipart/form-data': {
                schema: {
                  type: 'object',
                  required: ['type', 'reason', 'programType', 'programMode'],
                  properties: {
                    type: { type: 'string', enum: ['termination', 'idReplacement'] },
                    reason: { type: 'string' },
                    programType: { type: 'string' },
                    programMode: { type: 'string' },
                    documents: { type: 'array', items: { type: 'string', format: 'binary' }, maxItems: 5 },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: 'Request created with files', content: { 'application/json': { schema: { $ref: '#/components/schemas/ClearanceRequest' } } } },
            403: { description: 'Only students and teachers can submit requests' },
          },
        },
      },
      '/api/requests/approver-history': {
        get: {
          tags: ['Clearance Requests'],
          summary: 'Get all requests an approver has acted on or is waiting for',
          parameters: [
            { name: 'search', in: 'query', schema: { type: 'string' } },
            { name: 'searchBy', in: 'query', schema: { type: 'string' } },
            { name: 'status', in: 'query', schema: { type: 'string' } },
            { name: 'type', in: 'query', schema: { type: 'string' } },
            { name: 'dateFrom', in: 'query', schema: { type: 'string', format: 'date' } },
            { name: 'dateTo', in: 'query', schema: { type: 'string', format: 'date' } },
          ],
          responses: {
            200: { description: 'Array of requests', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/ClearanceRequest' } } } } },
            403: { description: 'Approver access required' },
          },
        },
      },
      '/api/requests/pending': {
        get: {
          tags: ['Clearance Requests'],
          summary: 'Get requests currently awaiting this approver\'s action',
          parameters: [
            { name: 'search', in: 'query', schema: { type: 'string' } },
            { name: 'searchBy', in: 'query', schema: { type: 'string' } },
            { name: 'type', in: 'query', schema: { type: 'string' } },
            { name: 'dateFrom', in: 'query', schema: { type: 'string', format: 'date' } },
            { name: 'dateTo', in: 'query', schema: { type: 'string', format: 'date' } },
          ],
          responses: {
            200: { description: 'Array of pending requests', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/ClearanceRequest' } } } } },
            403: { description: 'Approver access required' },
          },
        },
      },
      '/api/requests/all': {
        get: {
          tags: ['Clearance Requests'],
          summary: 'Get all requests (approver / admin)',
          parameters: [
            { name: 'search', in: 'query', schema: { type: 'string' } },
            { name: 'searchBy', in: 'query', schema: { type: 'string' } },
            { name: 'status', in: 'query', schema: { type: 'string' } },
            { name: 'type', in: 'query', schema: { type: 'string' } },
            { name: 'dateFrom', in: 'query', schema: { type: 'string', format: 'date' } },
            { name: 'dateTo', in: 'query', schema: { type: 'string', format: 'date' } },
          ],
          responses: {
            200: { description: 'Array of requests', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/ClearanceRequest' } } } } },
            403: { description: 'Unauthorized' },
          },
        },
      },
      '/api/requests/{id}/cancel': {
        put: {
          tags: ['Clearance Requests'],
          summary: 'Cancel a clearance request (student / teacher, own requests only)',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            200: { description: 'Request cancelled', content: { 'application/json': { schema: { $ref: '#/components/schemas/ClearanceRequest' } } } },
            400: { description: 'Cannot cancel pending, completed, or rejected requests' },
            403: { description: 'Unauthorized' },
            404: { description: 'Request not found' },
          },
        },
      },
      '/api/requests/{id}/approve': {
        put: {
          tags: ['Clearance Requests'],
          summary: 'Approve or reject a clearance request (approver / admin / teacher)',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ApproveRequestBody' } } },
          },
          responses: {
            200: { description: 'Request updated', content: { 'application/json': { schema: { $ref: '#/components/schemas/ClearanceRequest' } } } },
            400: { description: 'Rejection reason required or invalid ID' },
            403: { description: 'Unauthorized or wrong approval step' },
            404: { description: 'Request not found' },
          },
        },
      },
      '/api/requests/{id}/certificate': {
        get: {
          tags: ['Clearance Requests'],
          summary: 'Download clearance certificate as PDF',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            200: {
              description: 'PDF file',
              content: { 'application/pdf': { schema: { type: 'string', format: 'binary' } } },
            },
            400: { description: 'Certificate not ready yet' },
            403: { description: 'Unauthorized' },
            404: { description: 'Request not found' },
          },
        },
      },

      // WORKFLOW
      '/api/workflow/{type}/{program}': {
        get: {
          tags: ['Workflow'],
          summary: 'Get approval sequence for a request type and program',
          parameters: [
            { name: 'type', in: 'path', required: true, schema: { type: 'string', enum: ['termination', 'idReplacement'] } },
            { name: 'program', in: 'path', required: true, schema: { type: 'string', example: 'undergraduate-regular' } },
          ],
          responses: {
            200: {
              description: 'Approval steps',
              content: { 'application/json': { schema: { type: 'object', properties: { steps: { type: 'array', items: { type: 'string' } } } } } },
            },
            404: { description: 'Workflow not found' },
          },
        },
      },

      // ADMIN – USERS
      '/api/admin/users': {
        get: {
          tags: ['Admin – Users'],
          summary: 'List all users',
          parameters: [
            { name: 'search', in: 'query', schema: { type: 'string' } },
            { name: 'searchBy', in: 'query', schema: { type: 'string', enum: ['name', 'username', 'email', 'department'] } },
            { name: 'role', in: 'query', schema: { type: 'string', enum: ['all', 'student', 'teacher', 'approver', 'admin'] } },
            { name: 'status', in: 'query', schema: { type: 'string', enum: ['all', 'active', 'blocked'] } },
          ],
          responses: {
            200: { description: 'Array of users', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/UserPublic' } } } } },
            403: { description: 'Admin access required' },
          },
        },
        post: {
          tags: ['Admin – Users'],
          summary: 'Create a new user directly',
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/CreateUserRequest' } } },
          },
          responses: {
            201: { description: 'User created', content: { 'application/json': { schema: { $ref: '#/components/schemas/UserPublic' } } } },
            400: { description: 'Username already exists' },
            403: { description: 'Admin access required' },
          },
        },
      },
      '/api/admin/users/{id}/status': {
        put: {
          tags: ['Admin – Users'],
          summary: 'Block or unblock a user',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/UpdateUserStatusRequest' } } },
          },
          responses: {
            200: { description: 'Updated user', content: { 'application/json': { schema: { $ref: '#/components/schemas/UserPublic' } } } },
            400: { description: 'Cannot modify own account' },
            403: { description: 'Admin access required' },
            404: { description: 'User not found' },
          },
        },
      },
      '/api/admin/users/{id}': {
        delete: {
          tags: ['Admin – Users'],
          summary: 'Delete a user',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            200: { description: 'User deleted', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            400: { description: 'Cannot delete own account' },
            403: { description: 'Admin access required' },
            404: { description: 'User not found' },
          },
        },
      },
      '/api/admin/update-student-id/{id}': {
        put: {
          tags: ['Admin – Users'],
          summary: 'Update student ID for a user',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { type: 'object', required: ['studentId'], properties: { studentId: { type: 'string' } } } } },
          },
          responses: {
            200: { description: 'Student ID updated', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            403: { description: 'Admin access required' },
            404: { description: 'User not found' },
          },
        },
      },

      // ADMIN – REGISTRATIONS
      '/api/admin/registrations': {
        get: {
          tags: ['Admin – Registrations'],
          summary: 'List registration requests',
          parameters: [
            { name: 'search', in: 'query', schema: { type: 'string' } },
            { name: 'searchBy', in: 'query', schema: { type: 'string', enum: ['name', 'username', 'email', 'role', 'department'] } },
            { name: 'status', in: 'query', schema: { type: 'string', enum: ['all', 'pending', 'approved', 'rejected'], default: 'pending' } },
          ],
          responses: {
            200: { description: 'Array of registrations', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Registration' } } } } },
            403: { description: 'Admin access required' },
          },
        },
      },
      '/api/admin/registrations/{id}/approve': {
        put: {
          tags: ['Admin – Registrations'],
          summary: 'Approve or reject a registration',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/RegistrationActionBody' } } },
          },
          responses: {
            200: { description: 'Registration processed', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            403: { description: 'Admin access required' },
            404: { description: 'Registration not found' },
          },
        },
      },

      // ADMIN – REQUESTS
      '/api/admin/requests/{id}/reassign': {
        put: {
          tags: ['Admin – Requests'],
          summary: 'Reassign a pending request to a different approver',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ReassignRequestBody' } } },
          },
          responses: {
            200: { description: 'Request reassigned', content: { 'application/json': { schema: { $ref: '#/components/schemas/ClearanceRequest' } } } },
            400: { description: 'Can only reassign pending requests or invalid ID' },
            403: { description: 'Admin access required' },
            404: { description: 'Request not found' },
          },
        },
      },

      // ADMIN – STATS & SETTINGS
      '/api/admin/stats': {
        get: {
          tags: ['Admin – Dashboard'],
          summary: 'Get system statistics',
          responses: {
            200: { description: 'Stats object', content: { 'application/json': { schema: { $ref: '#/components/schemas/AdminStats' } } } },
            403: { description: 'Admin access required' },
          },
        },
      },
      '/api/admin/settings': {
        get: {
          tags: ['Admin – Dashboard'],
          summary: 'Get system settings',
          responses: {
            200: { description: 'Settings keyed by section', content: { 'application/json': { schema: { type: 'object' } } } },
            403: { description: 'Admin access required' },
          },
        },
        put: {
          tags: ['Admin – Dashboard'],
          summary: 'Update a settings section',
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/SettingsUpdateBody' } } },
          },
          responses: {
            200: { description: 'Settings updated', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            403: { description: 'Admin access required' },
          },
        },
      },
      '/api/admin/workflows': {
        get: {
          tags: ['Admin – Dashboard'],
          summary: 'Get all approval workflows',
          responses: {
            200: { description: 'Workflows keyed by type then program', content: { 'application/json': { schema: { type: 'object' } } } },
            403: { description: 'Admin access required' },
          },
        },
        put: {
          tags: ['Admin – Dashboard'],
          summary: 'Update an approval workflow',
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/WorkflowUpdateBody' } } },
          },
          responses: {
            200: { description: 'Workflow updated', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            403: { description: 'Admin access required' },
          },
        },
      },
      '/api/admin/audit-logs': {
        get: {
          tags: ['Admin – Dashboard'],
          summary: 'Get audit logs',
          parameters: [
            { name: 'limit', in: 'query', schema: { type: 'integer', default: 100 } },
            { name: 'action', in: 'query', schema: { type: 'string' } },
            { name: 'user', in: 'query', schema: { type: 'string' } },
            { name: 'dateFrom', in: 'query', schema: { type: 'string', format: 'date' } },
            { name: 'dateTo', in: 'query', schema: { type: 'string', format: 'date' } },
          ],
          responses: {
            200: { description: 'Array of audit logs', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/AuditLog' } } } } },
            403: { description: 'Admin access required' },
          },
        },
      },
      '/api/admin/backup': {
        post: {
          tags: ['Admin – Dashboard'],
          summary: 'Create a system backup',
          responses: {
            200: { description: 'Backup summary', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            403: { description: 'Admin access required' },
          },
        },
      },
      '/api/admin/restore': {
        post: {
          tags: ['Admin – Dashboard'],
          summary: 'Restore system from backup',
          responses: {
            200: { description: 'Restore result', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            403: { description: 'Admin access required' },
          },
        },
      },

      // REGISTRAR
      '/api/registrar/registrations': {
        get: {
          tags: ['Registrar'],
          summary: 'List registration requests (Registrar approver)',
          parameters: [
            { name: 'search', in: 'query', schema: { type: 'string' } },
            { name: 'searchBy', in: 'query', schema: { type: 'string' } },
            { name: 'status', in: 'query', schema: { type: 'string', default: 'pending' } },
          ],
          responses: {
            200: { description: 'Array of registrations', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Registration' } } } } },
            403: { description: 'Registrar access required' },
          },
        },
      },
      '/api/registrar/registrations/{id}/approve': {
        put: {
          tags: ['Registrar'],
          summary: 'Approve or reject a registration (Registrar approver)',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/RegistrationActionBody' } } },
          },
          responses: {
            200: { description: 'Registration processed', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
            403: { description: 'Registrar access required' },
            404: { description: 'Registration not found' },
          },
        },
      },
    },
  },
  apis: [], // all docs are defined inline above
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = swaggerSpec;
