package com.ahsan.greenroot.foundation.config;

import com.ahsan.greenroot.catalog.access.CategoryRepository;
import com.ahsan.greenroot.catalog.access.ProductRepository;
import com.ahsan.greenroot.catalog.domain.Category;
import com.ahsan.greenroot.catalog.domain.Product;
import com.ahsan.greenroot.identity.access.AppUserRepository;
import com.ahsan.greenroot.identity.domain.AppUser;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

/**
 * Data seeder — populates the database with initial sample data on first run.
 * @author Ahsan
 */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final AppUserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Only seed if database is empty
        if (userRepository.count() > 0) return;

        // Create admin user
        AppUser admin = AppUser.builder()
                .fullName("Ahsan (Admin)")
                .email("admin@greenroot.com")
                .passwordHash(passwordEncoder.encode("admin123"))
                .phone("+91-9876543210")
                .role(AppUser.Role.ADMIN)
                .build();
        userRepository.save(admin);

        // Create demo customer
        AppUser customer = AppUser.builder()
                .fullName("Demo Customer")
                .email("customer@greenroot.com")
                .passwordHash(passwordEncoder.encode("customer123"))
                .phone("+91-1234567890")
                .role(AppUser.Role.CUSTOMER)
                .build();
        userRepository.save(customer);

        // Create categories
        Category fruits = categoryRepository.save(Category.builder()
                .name("Organic Fruits").slug("organic-fruits")
                .description("Farm-fresh organic fruits handpicked for quality")
                .imageUrl("https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400")
                .build());

        Category vegetables = categoryRepository.save(Category.builder()
                .name("Organic Vegetables").slug("organic-vegetables")
                .description("Pesticide-free vegetables grown naturally")
                .imageUrl("https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400")
                .build());

        Category dairy = categoryRepository.save(Category.builder()
                .name("Dairy & Eggs").slug("dairy-eggs")
                .description("Fresh organic dairy products and free-range eggs")
                .imageUrl("https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400")
                .build());

        Category grains = categoryRepository.save(Category.builder()
                .name("Grains & Cereals").slug("grains-cereals")
                .description("Whole grains and cereals for a healthy lifestyle")
                .imageUrl("https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400")
                .build());

        Category spices = categoryRepository.save(Category.builder()
                .name("Herbs & Spices").slug("herbs-spices")
                .description("Aromatic organic herbs and spices")
                .imageUrl("https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400")
                .build());

        Category beverages = categoryRepository.save(Category.builder()
                .name("Beverages").slug("beverages")
                .description("Organic teas, juices, and healthy drinks")
                .imageUrl("https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400")
                .build());

        // Seed products
        productRepository.save(Product.builder()
                .title("Organic Honeycrisp Apples").slug("organic-honeycrisp-apples")
                .description("Sweet and crunchy Honeycrisp apples grown without pesticides. Perfect for snacking or baking.")
                .price(new BigDecimal("4.99")).discountPercent(10).stockQuantity(150)
                .imageUrl("https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400")
                .weight("1 kg").isOrganic(true).category(fruits).build());

        productRepository.save(Product.builder()
                .title("Fresh Organic Bananas").slug("fresh-organic-bananas")
                .description("Naturally ripened organic bananas rich in potassium and fiber.")
                .price(new BigDecimal("2.49")).discountPercent(0).stockQuantity(200)
                .imageUrl("https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400")
                .weight("1 dozen").isOrganic(true).category(fruits).build());

        productRepository.save(Product.builder()
                .title("Organic Avocados").slug("organic-avocados")
                .description("Creamy organic avocados perfect for guacamole, salads, and toast.")
                .price(new BigDecimal("6.99")).discountPercent(15).stockQuantity(80)
                .imageUrl("https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400")
                .weight("500g").isOrganic(true).category(fruits).build());

        productRepository.save(Product.builder()
                .title("Organic Baby Spinach").slug("organic-baby-spinach")
                .description("Tender baby spinach leaves, triple washed and ready to eat.")
                .price(new BigDecimal("3.49")).discountPercent(0).stockQuantity(120)
                .imageUrl("https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400")
                .weight("250g").isOrganic(true).category(vegetables).build());

        productRepository.save(Product.builder()
                .title("Organic Cherry Tomatoes").slug("organic-cherry-tomatoes")
                .description("Sweet and juicy cherry tomatoes grown in organic farms.")
                .price(new BigDecimal("3.99")).discountPercent(5).stockQuantity(100)
                .imageUrl("https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400")
                .weight("400g").isOrganic(true).category(vegetables).build());

        productRepository.save(Product.builder()
                .title("Organic Broccoli").slug("organic-broccoli")
                .description("Fresh organic broccoli florets packed with vitamins and minerals.")
                .price(new BigDecimal("2.99")).discountPercent(0).stockQuantity(90)
                .imageUrl("https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400")
                .weight("500g").isOrganic(true).category(vegetables).build());

        productRepository.save(Product.builder()
                .title("Farm Fresh Organic Milk").slug("farm-fresh-organic-milk")
                .description("Pure organic whole milk from grass-fed cows. No hormones or antibiotics.")
                .price(new BigDecimal("5.49")).discountPercent(0).stockQuantity(60)
                .imageUrl("https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400")
                .weight("1 Liter").isOrganic(true).category(dairy).build());

        productRepository.save(Product.builder()
                .title("Free Range Organic Eggs").slug("free-range-organic-eggs")
                .description("Eggs from free-range hens fed organic grain. Rich in omega-3.")
                .price(new BigDecimal("6.49")).discountPercent(10).stockQuantity(75)
                .imageUrl("https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400")
                .weight("12 pack").isOrganic(true).category(dairy).build());

        productRepository.save(Product.builder()
                .title("Organic Quinoa").slug("organic-quinoa")
                .description("Premium organic white quinoa — complete protein source for healthy meals.")
                .price(new BigDecimal("8.99")).discountPercent(20).stockQuantity(45)
                .imageUrl("https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400")
                .weight("500g").isOrganic(true).category(grains).build());

        productRepository.save(Product.builder()
                .title("Organic Brown Rice").slug("organic-brown-rice")
                .description("Whole grain organic brown rice with nutty flavor and chewy texture.")
                .price(new BigDecimal("4.49")).discountPercent(0).stockQuantity(100)
                .imageUrl("https://images.unsplash.com/photo-1536304993881-460e32f50f39?w=400")
                .weight("1 kg").isOrganic(true).category(grains).build());

        productRepository.save(Product.builder()
                .title("Organic Turmeric Powder").slug("organic-turmeric-powder")
                .description("Pure organic turmeric powder with high curcumin content for cooking and wellness.")
                .price(new BigDecimal("7.99")).discountPercent(5).stockQuantity(55)
                .imageUrl("https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400")
                .weight("200g").isOrganic(true).category(spices).build());

        productRepository.save(Product.builder()
                .title("Organic Green Tea").slug("organic-green-tea")
                .description("Premium loose-leaf organic green tea with antioxidant benefits.")
                .price(new BigDecimal("9.99")).discountPercent(10).stockQuantity(65)
                .imageUrl("https://images.unsplash.com/photo-1556881286-fc6915169721?w=400")
                .weight("100g").isOrganic(true).category(beverages).build());

        System.out.println("✅ GreenRoot database seeded successfully by Ahsan!");
    }
}
