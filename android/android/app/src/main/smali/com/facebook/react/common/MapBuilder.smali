.class public final Lcom/facebook/react/common/MapBuilder;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/common/MapBuilder$Builder;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/facebook/react/common/MapBuilder;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/common/MapBuilder;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/common/MapBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/common/MapBuilder;->INSTANCE:Lcom/facebook/react/common/MapBuilder;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final builder()Lcom/facebook/react/common/MapBuilder$Builder;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<K:",
            "Ljava/lang/Object;",
            "V:",
            "Ljava/lang/Object;",
            ">()",
            "Lcom/facebook/react/common/MapBuilder$Builder<",
            "TK;TV;>;"
        }
    .end annotation

    .line 1
    new-instance v0, Lcom/facebook/react/common/MapBuilder$Builder;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/common/MapBuilder$Builder;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public static final newHashMap()Ljava/util/HashMap;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<K:",
            "Ljava/lang/Object;",
            "V:",
            "Ljava/lang/Object;",
            ">()",
            "Ljava/util/HashMap<",
            "TK;TV;>;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/HashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public static final of()Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<K:",
            "Ljava/lang/Object;",
            "V:",
            "Ljava/lang/Object;",
            ">()",
            "Ljava/util/Map<",
            "TK;TV;>;"
        }
    .end annotation

    .line 58
    invoke-static {}, Lcom/facebook/react/common/MapBuilder;->newHashMap()Ljava/util/HashMap;

    move-result-object v0

    return-object v0
.end method

.method public static final of(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<K:",
            "Ljava/lang/Object;",
            "V:",
            "Ljava/lang/Object;",
            ">(TK;TV;)",
            "Ljava/util/Map<",
            "TK;TV;>;"
        }
    .end annotation

    .line 46
    new-instance v0, Li12;

    invoke-direct {v0, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 47
    filled-new-array {v0}, [Li12;

    move-result-object p0

    invoke-static {p0}, Lfp1;->b([Li12;)Ljava/util/HashMap;

    move-result-object p0

    return-object p0
.end method

.method public static final of(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<K:",
            "Ljava/lang/Object;",
            "V:",
            "Ljava/lang/Object;",
            ">(TK;TV;TK;TV;)",
            "Ljava/util/Map<",
            "TK;TV;>;"
        }
    .end annotation

    .line 48
    new-instance v0, Li12;

    invoke-direct {v0, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p0, Li12;

    invoke-direct {p0, p2, p3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 49
    filled-new-array {v0, p0}, [Li12;

    move-result-object p0

    invoke-static {p0}, Lfp1;->b([Li12;)Ljava/util/HashMap;

    move-result-object p0

    return-object p0
.end method

.method public static final of(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<K:",
            "Ljava/lang/Object;",
            "V:",
            "Ljava/lang/Object;",
            ">(TK;TV;TK;TV;TK;TV;)",
            "Ljava/util/Map<",
            "TK;TV;>;"
        }
    .end annotation

    .line 50
    new-instance v0, Li12;

    invoke-direct {v0, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p0, Li12;

    invoke-direct {p0, p2, p3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p1, Li12;

    invoke-direct {p1, p4, p5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 51
    filled-new-array {v0, p0, p1}, [Li12;

    move-result-object p0

    invoke-static {p0}, Lfp1;->b([Li12;)Ljava/util/HashMap;

    move-result-object p0

    return-object p0
.end method

.method public static final of(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<K:",
            "Ljava/lang/Object;",
            "V:",
            "Ljava/lang/Object;",
            ">(TK;TV;TK;TV;TK;TV;TK;TV;)",
            "Ljava/util/Map<",
            "TK;TV;>;"
        }
    .end annotation

    .line 52
    new-instance v0, Li12;

    invoke-direct {v0, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p0, Li12;

    invoke-direct {p0, p2, p3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p1, Li12;

    invoke-direct {p1, p4, p5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p2, Li12;

    invoke-direct {p2, p6, p7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 53
    filled-new-array {v0, p0, p1, p2}, [Li12;

    move-result-object p0

    invoke-static {p0}, Lfp1;->b([Li12;)Ljava/util/HashMap;

    move-result-object p0

    return-object p0
.end method

.method public static final of(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<K:",
            "Ljava/lang/Object;",
            "V:",
            "Ljava/lang/Object;",
            ">(TK;TV;TK;TV;TK;TV;TK;TV;TK;TV;)",
            "Ljava/util/Map<",
            "TK;TV;>;"
        }
    .end annotation

    .line 54
    new-instance v0, Li12;

    invoke-direct {v0, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p0, Li12;

    invoke-direct {p0, p2, p3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p1, Li12;

    invoke-direct {p1, p4, p5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p2, Li12;

    invoke-direct {p2, p6, p7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p3, Li12;

    invoke-direct {p3, p8, p9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 55
    filled-new-array {v0, p0, p1, p2, p3}, [Li12;

    move-result-object p0

    invoke-static {p0}, Lfp1;->b([Li12;)Ljava/util/HashMap;

    move-result-object p0

    return-object p0
.end method

.method public static final of(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<K:",
            "Ljava/lang/Object;",
            "V:",
            "Ljava/lang/Object;",
            ">(TK;TV;TK;TV;TK;TV;TK;TV;TK;TV;TK;TV;)",
            "Ljava/util/Map<",
            "TK;TV;>;"
        }
    .end annotation

    move-object v0, p0

    .line 56
    new-instance p0, Li12;

    invoke-direct {p0, v0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p1, Li12;

    invoke-direct {p1, p2, p3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p2, Li12;

    invoke-direct {p2, p4, p5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p3, Li12;

    invoke-direct {p3, p6, p7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p4, Li12;

    invoke-direct {p4, p8, p9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    new-instance p5, Li12;

    invoke-direct {p5, p10, p11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 57
    filled-new-array/range {p0 .. p5}, [Li12;

    move-result-object p0

    invoke-static {p0}, Lfp1;->b([Li12;)Ljava/util/HashMap;

    move-result-object p0

    return-object p0
.end method

.method public static final of(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<K:",
            "Ljava/lang/Object;",
            "V:",
            "Ljava/lang/Object;",
            ">(TK;TV;TK;TV;TK;TV;TK;TV;TK;TV;TK;TV;TK;TV;)",
            "Ljava/util/Map<",
            "TK;TV;>;"
        }
    .end annotation

    .line 1
    move-object v0, p0

    .line 2
    new-instance p0, Li12;

    .line 3
    .line 4
    invoke-direct {p0, v0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 5
    .line 6
    .line 7
    new-instance p1, Li12;

    .line 8
    .line 9
    invoke-direct {p1, p2, p3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 10
    .line 11
    .line 12
    new-instance p2, Li12;

    .line 13
    .line 14
    invoke-direct {p2, p4, p5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    new-instance p3, Li12;

    .line 18
    .line 19
    invoke-direct {p3, p6, p7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    new-instance p4, Li12;

    .line 23
    .line 24
    invoke-direct {p4, p8, p9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    new-instance p5, Li12;

    .line 28
    .line 29
    invoke-direct {p5, p10, p11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    new-instance p6, Li12;

    .line 33
    .line 34
    invoke-direct {p6, p12, p13}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    filled-new-array/range {p0 .. p6}, [Li12;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    invoke-static {p0}, Lfp1;->b([Li12;)Ljava/util/HashMap;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    return-object p0
.end method
