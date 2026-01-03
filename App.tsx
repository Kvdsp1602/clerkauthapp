import {
  ClerkProvider,
  SignedIn,
  SignedOut,
  SignIn,
  useUser,
  useClerk,
} from "@clerk/clerk-react";
import { View, Text, Button, StyleSheet, ScrollView } from "react-native";
import { useState } from "react";

function HomePage() {
  return (
    <ScrollView contentContainerStyle={styles.card}>
      <Text style={styles.title}>Home – Course Content</Text>

      <Text style={styles.section}>Probability and Statistics</Text>
      <Text style={styles.text}>
        Counting (permutations and combinations), probability axioms, sample
        space, events, independent and mutually exclusive events, marginal,
        conditional and joint probability, Bayes theorem, conditional
        expectation and variance, mean, median, mode, standard deviation,
        correlation, covariance, random variables, discrete random variables
        and PMFs, Bernoulli, binomial, uniform, Poisson distributions,
        continuous random variables, PDFs, exponential, normal, standard
        normal, t-distribution, chi-squared distribution, CDF, conditional PDF,
        central limit theorem, confidence interval, z-test, t-test,
        chi-squared test.
      </Text>

      <Text style={styles.section}>Linear Algebra</Text>
      <Text style={styles.text}>
        Vector spaces and subspaces, linear dependence and independence,
        matrices, projection, orthogonal and idempotent matrices, partition
        matrices, quadratic forms, systems of linear equations, Gaussian
        elimination, eigenvalues and eigenvectors, determinant, rank, nullity,
        LU decomposition, singular value decomposition.
      </Text>

      <Text style={styles.section}>Calculus and Optimization</Text>
      <Text style={styles.text}>
        Functions of a single variable, limits, continuity,
        differentiability, Taylor series, maxima and minima, optimization
        problems involving a single variable.
      </Text>

      <Text style={styles.section}>
        Programming, Data Structures and Algorithms
      </Text>
      <Text style={styles.text}>
        Python programming, stacks, queues, linked lists, trees, hash tables,
        linear and binary search, sorting algorithms (selection, bubble,
        insertion), divide and conquer (merge sort, quick sort), graph theory,
        graph traversal algorithms, shortest path algorithms.
      </Text>

      <Text style={styles.section}>
        Database Management and Warehousing
      </Text>
      <Text style={styles.text}>
        ER model, relational model, relational algebra, tuple calculus, SQL,
        integrity constraints, normalization, file organization, indexing,
        data types, data transformation, data warehouse modeling,
        multidimensional schemas, concept hierarchies, measures.
      </Text>

      <Text style={styles.section}>Machine Learning</Text>
      <Text style={styles.text}>
        Supervised learning: regression, classification, linear and logistic
        regression, ridge regression, k-NN, Naive Bayes, LDA, SVM, decision
        trees, bias-variance tradeoff, cross-validation, neural networks.
        Unsupervised learning: clustering (k-means, hierarchical),
        dimensionality reduction, PCA.
      </Text>

      <Text style={styles.section}>Artificial Intelligence</Text>
      <Text style={styles.text}>
        Search techniques (informed, uninformed, adversarial), propositional
        and predicate logic, reasoning under uncertainty, conditional
        independence, exact and approximate inference.
      </Text>
    </ScrollView>
  );
}

function ProfilePage() {
  const { user } = useUser();
  const { signOut } = useClerk();

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.text}>
        Email: {user?.primaryEmailAddress?.emailAddress}
      </Text>
      <Text style={styles.text}>User ID: {user?.id}</Text>
      <Text style={styles.text}>
        Name: {user?.firstName || "-"} {user?.lastName || ""}
      </Text>

      <View style={{ marginTop: 16 }}>
        <Button title="Logout" onPress={() => signOut()} />
      </View>
    </View>
  );
}

function Dashboard() {
  const [page, setPage] = useState<"home" | "profile">("home");

  return (
    <View style={styles.container}>
      <View style={styles.nav}>
        <Button title="Home" onPress={() => setPage("home")} />
        <Button title="Profile" onPress={() => setPage("profile")} />
      </View>

      {page === "home" ? <HomePage /> : <ProfilePage />}
    </View>
  );
}

export default function App() {
  return (
    <ClerkProvider publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!}>
      <SignedOut>
        <View style={styles.container}>
          <View style={styles.card}>
            <SignIn />
          </View>
        </View>
      </SignedOut>

      <SignedIn>
        <Dashboard />
      </SignedIn>
    </ClerkProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    padding: 16,
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  section: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 6,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    color: "#333",
  },
});

