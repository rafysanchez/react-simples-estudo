import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Alert } from "../components/Alert";
import { Button } from "../components/common/Button";
import { Input } from "../components/common/Input";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { userService } from "../services/userService";
import { Role, UserFormValues, UserStatus } from "../types";
import styles from "./PageShell.module.css";

const initialValues: UserFormValues = {
  name: "",
  email: "",
  role: "user",
  department: "",
  status: "active",
};

const roleOptions = [
  { label: "Admin", value: "admin" },
  { label: "Manager", value: "manager" },
  { label: "User", value: "user" },
];

const statusOptions = [
  { label: "Active", value: "active" },
  { label: "Invited", value: "invited" },
  { label: "Disabled", value: "disabled" },
];

export function UserFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);
  const [values, setValues] = useState<UserFormValues>(initialValues);
  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      return;
    }

    setLoading(true);
    userService
      .getById(id)
      .then((user) => {
        setValues({
          name: user.name,
          email: user.email,
          role: user.role,
          department: user.department,
          status: user.status,
        });
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load user.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleChange = useCallback(
    (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      const { name, value } = event.target;
      setValues((current) => ({
        ...current,
        [name]:
          name === "role"
            ? (value as Role)
            : name === "status"
              ? (value as UserStatus)
              : value,
      }));
    },
    [],
  );

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setSubmitting(true);
      setError(null);

      try {
        const response = isEditing && id
          ? await userService.update(id, values)
          : await userService.create(values);

        navigate(`/users/${response.id}`);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to save user.");
      } finally {
        setSubmitting(false);
      }
    },
    [id, isEditing, navigate, values],
  );

  const title = useMemo(
    () => (isEditing ? "Edit user" : "Create user"),
    [isEditing],
  );

  if (loading) {
    return <LoadingSpinner message="Loading user..." />;
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div>
          <span className={styles.pill}>{isEditing ? "Update record" : "New record"}</span>
          <h1>{title}</h1>
          <p>Keep the form simple and route all persistence through the mocked service layer.</p>
        </div>
      </section>

      <section className={styles.card}>
        {error ? <Alert type="error" message={error} onClose={() => setError(null)} /> : null}

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <Input
              label="Full name"
              name="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Taylor Reed"
              required
            />
            <Input
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder="taylor.reed@northstar.com"
              required
            />
            <Input
              label="Role"
              name="role"
              kind="select"
              value={values.role}
              onChange={handleChange}
              options={roleOptions}
            />
            <Input
              label="Status"
              name="status"
              kind="select"
              value={values.status}
              onChange={handleChange}
              options={statusOptions}
            />
          </div>

          <Input
            label="Department"
            name="department"
            value={values.department}
            onChange={handleChange}
            placeholder="Revenue Operations"
            required
          />

          <div className={styles.formActions}>
            <Button type="submit" size="lg" disabled={submitting}>
              {submitting ? "Saving..." : "Save user"}
            </Button>
            <Link to={isEditing && id ? `/users/${id}` : "/users"}>
              <Button variant="secondary" size="lg">
                Cancel
              </Button>
            </Link>
          </div>
        </form>
      </section>
    </div>
  );
}
