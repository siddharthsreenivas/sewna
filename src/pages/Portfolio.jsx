import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Search, Star, MapPin, Heart } from "lucide-react";
import designers from "../data/designersData";
import Logo from "@/components/Logo";

const Portfolio = () => {
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedSpecialty, setSelectedSpecialty] = useState("all");
	const [favorites, setFavorites] = useState([]);

	const toggleFavorite = (id) => {
		setFavorites((prev) =>
			prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
		);
	};

	const filteredDesigners = designers.filter((designer) => {
		const matchesSearch =
			designer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			designer.specialty.toLowerCase().includes(searchQuery.toLowerCase());
		const matchesSpecialty =
			selectedSpecialty === "all" || designer.specialty === selectedSpecialty;
		return matchesSearch && matchesSpecialty;
	});

	return (
		<div className="min-h-screen bg-background">
			{/* Header */}
			<header className="border-b bg-white sticky h-20 top-0 z-10">
				<div className="container mx-auto py-4 relative">
					<Logo />
					<div className="absolute left-20 -top-20">
						<Link
							to="/"
							className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
						>
							<ArrowLeft className="w-4 h-4 mr-2" />
							Back
						</Link>
					</div>
				</div>
			</header>

			{/* Hero Section */}
			<section className="bg-linear-to-b from-theme/25 to-background py-26">
				<div className="container mx-auto px-4">
					<div className="max-w-3xl mx-auto text-center space-y-6">
						<h2 className="text-5xl font-bold">
							Discover Your Perfect <span className="text-theme">Designer</span>
						</h2>
						<p className="text-xl text-muted-foreground">
							Connect with talented designers who understand your vision and
							bring your dream outfits to life
						</p>
					</div>
				</div>
			</section>

			{/* Search & Filter Section */}
			<section className="py-8 border-b bg-white">
				<div className="container mx-auto px-4">
					<div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
						<div className="flex-1 relative">
							<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
							<Input
								placeholder="Search designers by name or specialty..."
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="pl-10 h-12"
							/>
						</div>
						<Select
							value={selectedSpecialty}
							onValueChange={setSelectedSpecialty}
						>
							<SelectTrigger className="w-full md:w-64 min-h-12">
								<SelectValue placeholder="Filter by specialty" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">All Specialties</SelectItem>
								<SelectItem value="Traditional Wear">
									Traditional Wear
								</SelectItem>
								<SelectItem value="Contemporary Fashion">
									Contemporary Fashion
								</SelectItem>
								<SelectItem value="Bridal Couture">Bridal Couture</SelectItem>
								<SelectItem value="Men's Fashion">Men's Fashion</SelectItem>
								<SelectItem value="Fusion Wear">Fusion Wear</SelectItem>
								<SelectItem value="Sustainable Fashion">
									Sustainable Fashion
								</SelectItem>
							</SelectContent>
						</Select>
					</div>
				</div>
			</section>

			{/* Designers Grid */}
			<section className="py-12">
				<div className="container mx-auto px-4">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
						{filteredDesigners.map((designer) => (
							<Card
								key={designer.id}
								className="overflow-hidden hover:shadow-lg transition-shadow"
							>
								<div className="relative">
									<img
										src={designer.image}
										alt={designer.name}
										className="w-full h-64 object-cover scale-120"
									/>
									<button
										onClick={() => toggleFavorite(designer.id)}
										className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
									>
										<Heart
											className={`w-5 h-5 ${
												favorites.includes(designer.id)
													? "fill-theme text-theme"
													: "text-muted-foreground"
											}`}
										/>
									</button>
								</div>
								<CardContent className="p-6 space-y-4">
									<div>
										<h3 className="text-xl font-bold mb-1">{designer.name}</h3>
										<p className="text-theme font-medium">
											{designer.specialty}
										</p>
									</div>

									<div className="flex items-center gap-2 text-sm text-muted-foreground">
										<MapPin className="w-4 h-4" />
										{designer.location}
									</div>

									<div className="flex items-center gap-3">
										<div className="flex items-center gap-1">
											<Star className="w-4 h-4 fill-theme text-theme" />
											<span className="font-semibold">{designer.rating}</span>
										</div>
										<span className="text-sm text-muted-foreground">
											({designer.reviews} reviews)
										</span>
										<span className="text-sm font-medium ml-auto">
											{designer.price}
										</span>
									</div>

									<div className="flex flex-wrap gap-2">
										{designer.styles.map((style, index) => (
											<Badge
												key={index}
												variant="secondary"
												className="text-xs"
											>
												{style}
											</Badge>
										))}
									</div>

									<Button className="w-full bg-theme hover:bg-theme/80">
										View Portfolio
									</Button>
								</CardContent>
							</Card>
						))}
					</div>

					{filteredDesigners.length === 0 && (
						<div className="text-center py-12">
							<p className="text-xl text-muted-foreground">
								No designers found matching your criteria
							</p>
						</div>
					)}
				</div>
			</section>
		</div>
	);
};

export default Portfolio;
