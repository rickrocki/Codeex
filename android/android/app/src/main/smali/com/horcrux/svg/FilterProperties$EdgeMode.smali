.class final enum Lcom/horcrux/svg/FilterProperties$EdgeMode;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/horcrux/svg/FilterProperties;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x4018
    name = "EdgeMode"
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/horcrux/svg/FilterProperties$EdgeMode;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $VALUES:[Lcom/horcrux/svg/FilterProperties$EdgeMode;

.field public static final enum DUPLICATE:Lcom/horcrux/svg/FilterProperties$EdgeMode;

.field public static final enum NONE:Lcom/horcrux/svg/FilterProperties$EdgeMode;

.field public static final enum UNKNOWN:Lcom/horcrux/svg/FilterProperties$EdgeMode;

.field public static final enum WRAP:Lcom/horcrux/svg/FilterProperties$EdgeMode;

.field private static final edgeModeToEnum:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/horcrux/svg/FilterProperties$EdgeMode;",
            ">;"
        }
    .end annotation
.end field


# instance fields
.field private final edgeMode:Ljava/lang/String;


# direct methods
.method private static synthetic $values()[Lcom/horcrux/svg/FilterProperties$EdgeMode;
    .locals 4

    .line 1
    sget-object v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;->UNKNOWN:Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 2
    .line 3
    sget-object v1, Lcom/horcrux/svg/FilterProperties$EdgeMode;->DUPLICATE:Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 4
    .line 5
    sget-object v2, Lcom/horcrux/svg/FilterProperties$EdgeMode;->WRAP:Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 6
    .line 7
    sget-object v3, Lcom/horcrux/svg/FilterProperties$EdgeMode;->NONE:Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 8
    .line 9
    filled-new-array {v0, v1, v2, v3}, [Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 6

    .line 1
    new-instance v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 2
    .line 3
    const-string v1, "unknown"

    .line 4
    .line 5
    const-string v2, "UNKNOWN"

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    invoke-direct {v0, v2, v3, v1}, Lcom/horcrux/svg/FilterProperties$EdgeMode;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 9
    .line 10
    .line 11
    sput-object v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;->UNKNOWN:Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 12
    .line 13
    new-instance v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    const-string v2, "duplicate"

    .line 17
    .line 18
    const-string v4, "DUPLICATE"

    .line 19
    .line 20
    invoke-direct {v0, v4, v1, v2}, Lcom/horcrux/svg/FilterProperties$EdgeMode;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 21
    .line 22
    .line 23
    sput-object v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;->DUPLICATE:Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 24
    .line 25
    new-instance v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 26
    .line 27
    const/4 v1, 0x2

    .line 28
    const-string v2, "wrap"

    .line 29
    .line 30
    const-string v4, "WRAP"

    .line 31
    .line 32
    invoke-direct {v0, v4, v1, v2}, Lcom/horcrux/svg/FilterProperties$EdgeMode;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 33
    .line 34
    .line 35
    sput-object v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;->WRAP:Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 36
    .line 37
    new-instance v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 38
    .line 39
    const/4 v1, 0x3

    .line 40
    const-string v2, "none"

    .line 41
    .line 42
    const-string v4, "NONE"

    .line 43
    .line 44
    invoke-direct {v0, v4, v1, v2}, Lcom/horcrux/svg/FilterProperties$EdgeMode;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 45
    .line 46
    .line 47
    sput-object v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;->NONE:Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 48
    .line 49
    invoke-static {}, Lcom/horcrux/svg/FilterProperties$EdgeMode;->$values()[Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    sput-object v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;->$VALUES:[Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 54
    .line 55
    new-instance v0, Ljava/util/HashMap;

    .line 56
    .line 57
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 58
    .line 59
    .line 60
    sput-object v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;->edgeModeToEnum:Ljava/util/Map;

    .line 61
    .line 62
    invoke-static {}, Lcom/horcrux/svg/FilterProperties$EdgeMode;->values()[Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    array-length v1, v0

    .line 67
    :goto_0
    if-ge v3, v1, :cond_0

    .line 68
    .line 69
    aget-object v2, v0, v3

    .line 70
    .line 71
    sget-object v4, Lcom/horcrux/svg/FilterProperties$EdgeMode;->edgeModeToEnum:Ljava/util/Map;

    .line 72
    .line 73
    iget-object v5, v2, Lcom/horcrux/svg/FilterProperties$EdgeMode;->edgeMode:Ljava/lang/String;

    .line 74
    .line 75
    invoke-interface {v4, v5, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    add-int/lit8 v3, v3, 0x1

    .line 79
    .line 80
    goto :goto_0

    .line 81
    :cond_0
    return-void
.end method

.method private constructor <init>(Ljava/lang/String;ILjava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput-object p3, p0, Lcom/horcrux/svg/FilterProperties$EdgeMode;->edgeMode:Ljava/lang/String;

    .line 5
    .line 6
    return-void
.end method

.method public static getEnum(Ljava/lang/String;)Lcom/horcrux/svg/FilterProperties$EdgeMode;
    .locals 2

    .line 1
    sget-object v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;->edgeModeToEnum:Ljava/util/Map;

    .line 2
    .line 3
    invoke-interface {v0, p0}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    invoke-interface {v0, p0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    check-cast p0, Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    const-string v0, "Unknown \'edgeMode\' Value: "

    .line 17
    .line 18
    invoke-static {v0, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/horcrux/svg/FilterProperties$EdgeMode;
    .locals 1

    .line 1
    const-class v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/horcrux/svg/FilterProperties$EdgeMode;
    .locals 1

    .line 1
    sget-object v0, Lcom/horcrux/svg/FilterProperties$EdgeMode;->$VALUES:[Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 2
    .line 3
    invoke-virtual {v0}, [Lcom/horcrux/svg/FilterProperties$EdgeMode;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/horcrux/svg/FilterProperties$EdgeMode;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/horcrux/svg/FilterProperties$EdgeMode;->edgeMode:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method
