.class public final Lcq3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final c:Lcq3;


# instance fields
.field public final a:Z

.field public final b:Lyg3;


# direct methods
.method static constructor <clinit>()V
    .locals 6

    .line 1
    const/4 v0, 0x4

    .line 2
    new-array v1, v0, [Ljava/lang/Object;

    .line 3
    .line 4
    new-instance v2, Lcq3;

    .line 5
    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-static {v3, v1}, Lqg3;->j(I[Ljava/lang/Object;)Lyg3;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-direct {v2, v3, v1}, Lcq3;-><init>(ZLyg3;)V

    .line 12
    .line 13
    .line 14
    sput-object v2, Lcq3;->c:Lcq3;

    .line 15
    .line 16
    new-array v1, v0, [Ljava/lang/Object;

    .line 17
    .line 18
    new-instance v2, Lfk3;

    .line 19
    .line 20
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 21
    .line 22
    .line 23
    array-length v4, v1

    .line 24
    const/4 v5, 0x1

    .line 25
    if-ge v4, v5, :cond_0

    .line 26
    .line 27
    invoke-static {v4, v5}, Ld04;->b(II)I

    .line 28
    .line 29
    .line 30
    move-result v4

    .line 31
    invoke-static {v1, v4}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    :cond_0
    move-object v4, v1

    .line 36
    add-int/2addr v5, v3

    .line 37
    aput-object v2, v1, v3

    .line 38
    .line 39
    invoke-static {v5, v4}, Lqg3;->j(I[Ljava/lang/Object;)Lyg3;

    .line 40
    .line 41
    .line 42
    new-array v0, v0, [Ljava/lang/Object;

    .line 43
    .line 44
    invoke-static {v3, v0}, Lqg3;->j(I[Ljava/lang/Object;)Lyg3;

    .line 45
    .line 46
    .line 47
    return-void
.end method

.method public synthetic constructor <init>(ZLyg3;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-boolean p1, p0, Lcq3;->a:Z

    .line 5
    .line 6
    iput-object p2, p0, Lcq3;->b:Lyg3;

    .line 7
    .line 8
    return-void
.end method
