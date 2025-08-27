import streamlit as st

# -----------------------
# Page Config
# -----------------------
st.set_page_config(
    page_title="Joshan Poudel - Portfolio", page_icon="💼", layout="wide"
)


# -----------------------
# Sidebar (Photo + Links)
# -----------------------
st.sidebar.image(
    "https://media.licdn.com/dms/image/v2/D4D03AQF5Y7TVlWiizA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1701148166506?e=1758153600&v=beta&t=GliA_lqOLa9nu7IvX9YRzs3gL84vWhs5RT0xbzWVP24",
    caption="Joshan Poudel",
    width=200,
)
st.sidebar.markdown("### 🌐 Connect with me")
st.sidebar.markdown("[LinkedIn](https://www.linkedin.com/)")
st.sidebar.markdown("[GitHub](https://github.com/joshanpoudel)")
st.sidebar.markdown("[Email](mailto:josanpoudel444@gmail.com)")


st.sidebar.markdown("____")
st.sidebar.title("📌 Navigation")
page = st.sidebar.radio(
    "Go to",
    [
        "🏠 Home",
        "👤 About",
        "💡 Skills",
        "📂 Projects",
        "🎓 Education",
        "🏆 Achivement",
        "📄 Resume",
        "📬 Contact",
    ],
)

# -----------------------
# HOME
# -----------------------

if page == "🏠 Home":
    st.title("👋 Welcome to My Portfolio")
    st.write(
        """
Hi, I'm **joshan Poudel** - a Computer Engineering Student and aspiring Data Science.
Passionate about building **mobile apps, data-driven solutions, and AI tools**.             
"""
    )
    st.success("✨ Explore my skills, projects, and resume using the sidebar!")

# -----------------------
# ABOUT
# -----------------------
elif page == "👤 About":
    col1, col2 = st.columns([1, 2])
    with col1:
        st.image(
            "https://media.licdn.com/dms/image/v2/D4D03AQF5Y7TVlWiizA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1701148166506?e=1758153600&v=beta&t=GliA_lqOLa9nu7IvX9YRzs3gL84vWhs5RT0xbzWVP24",
            width=250,
        )
    with col2:
        st.header("About Me")
        st.write(
            """
Enthusiastic and dedicated developer with hands-on experience in **Flutter** and **Python**,  
        currently expanding expertise into **Data Science**.  

        Skilled in building mobile applications, scripting automation tools,  
        and exploring data-driven solutions.  

        Passionate about embracing new technologies to solve real-world challenges.  
        """
        )


# -----------------------
# SKILLS
# -----------------------

elif page == "💡 Skills":
    st.header("💡 My Skills")

    st.write("**Languages:** Nepali(Expert), English(Expert)")
    st.write("**Programming:** Flutter (Skillful), Python(Skillful)")
    st.write(
        "**Data Science Tools:** NumPy (Expereiened), Pandas (Experienced), Matplotlib (Experienced), Jupyter Notebooks (Expert), Scikit-Learn (Experienced)"
    )


# -----------------------
# PROJECTS
# -----------------------


elif page == "📂 Projects":
    st.header("📂 Projects Involved")

    st.markdown("### 📱 CampusConnect App")
    st.write(
        """
Developed a student information system to manage course materials, announcements, and student data.  
    Integrated Firebase for backend storage and real-time updates.  
    🔗 [GitHub Repo](https://github.com/joshanpoudel/campus-connect-app)
"""
    )

    st.markdown("### 📊 Exploratory Data Analysis")
    st.write(
        """
Performed **EDA** on datasets (e.g., Titanic, Iris) using Pandas and Matplotlib.  
    Derived actionable insights to refine data handling proficiency.
"""
    )

# -----------------------
# EDUCATION
# -----------------------

elif page == "🎓 Education":
    st.header("🎓 Education")

    st.subheader("BE in Computer Engineering")
    st.write("Madan Bhandari Collage of Engineering, Morang - Aug 2019 to Jan 2025")

    st.subheader("+2 Science")
    st.write("Siddhartha Higher Secondary English School, Damak - Jan 2017 to Aug 2019")

    st.subheader("📜 Training / Certifications")
    st.write("_ Introduction to Data Science - Udemy (2025)")
    st.write("_ Introduction for Everybody - FreeCodecamp (2025)")


# -----------------------
# ACHIEVEMENTS
# -----------------------

elif page == "🏆 Achievements":
    st.header("🏆 Achievements")
    st.write("_ 1st Runner Up - **Vertex Hacks Hackathon**")


# -----------------------
# RESUME
# -----------------------

elif page == "📄 Resume":
    st.header("📄 Resume / CV")

    with open("Joshan-CV.pdf", "rb") as pdf_file:
        PDFbyte = pdf_file.read()

    st.download_button(
        label="📥 Download My CV",
        data=PDFbyte,
        file_name="Joshan-CV.pdf",
        mime="application/pdf",
    )
    st.info("💡 My resume is also available on request via LinkedIn or Email.")

# -----------------------
# CONTACT
# -----------------------


elif page == "📬 Contact":
    st.header("📬 Contact Me")
    st.write("i'd love to connect! Fill out the form below:")

    with st.form("contact_form"):
        name = st.text_input("Your Name")
        email = st.text_input("Your Email")
        message = st.text_area("message")
        submitted = st.form_submit_button("send")
        if submitted:
            if name and email and message:
                st.success("✅ Thank you! Your message has been received.")
            else:
                st.error("⚠️ Please complete all fields before submitting.")

# -----------------------
# FOOTER
# -----------------------

st.markdown("_____")
st.markdown(
    "<div style='text-align:center;color=grey'>Built with ❤️ using Stramlit . © 2025 Joshan Poudel</div",
    unsafe_allow_html=True,
)
