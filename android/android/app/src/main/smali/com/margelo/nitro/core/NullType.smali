.class public final Lcom/margelo/nitro/core/NullType;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final Companion:Lyw1;

.field public static final NULL:Lcom/margelo/nitro/core/NullType;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lyw1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/core/NullType;->Companion:Lyw1;

    .line 7
    .line 8
    new-instance v0, Lcom/margelo/nitro/core/NullType;

    .line 9
    .line 10
    invoke-direct {v0}, Lcom/margelo/nitro/core/NullType;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, Lcom/margelo/nitro/core/NullType;->NULL:Lcom/margelo/nitro/core/NullType;

    .line 14
    .line 15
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


# virtual methods
.method public equals(Ljava/lang/Object;)Z
    .locals 0

    .line 1
    instance-of p0, p1, Lcom/margelo/nitro/core/NullType;

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method
