.class public abstract Lgj3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lrq0;

.field public static final b:[Lrq0;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lrq0;

    .line 2
    .line 3
    const-string v1, "moduleinstall"

    .line 4
    .line 5
    const-wide/16 v2, 0x7

    .line 6
    .line 7
    invoke-direct {v0, v1, v2, v3}, Lrq0;-><init>(Ljava/lang/String;J)V

    .line 8
    .line 9
    .line 10
    sput-object v0, Lgj3;->a:Lrq0;

    .line 11
    .line 12
    filled-new-array {v0}, [Lrq0;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    sput-object v0, Lgj3;->b:[Lrq0;

    .line 17
    .line 18
    return-void
.end method

.method public static a(Lyl;Z)I
    .locals 11

    .line 1
    iget v0, p0, Lyl;->b:I

    .line 2
    .line 3
    iget v1, p0, Lyl;->c:I

    .line 4
    .line 5
    if-nez p1, :cond_0

    .line 6
    .line 7
    move v10, v1

    .line 8
    move v1, v0

    .line 9
    move v0, v10

    .line 10
    :cond_0
    iget-object p0, p0, Lyl;->d:[Ljava/lang/Object;

    .line 11
    .line 12
    check-cast p0, [[B

    .line 13
    .line 14
    const/4 v2, 0x0

    .line 15
    move v3, v2

    .line 16
    move v4, v3

    .line 17
    :goto_0
    if-ge v3, v1, :cond_6

    .line 18
    .line 19
    const/4 v5, -0x1

    .line 20
    move v6, v2

    .line 21
    move v7, v6

    .line 22
    :goto_1
    const/4 v8, 0x5

    .line 23
    if-ge v6, v0, :cond_4

    .line 24
    .line 25
    if-eqz p1, :cond_1

    .line 26
    .line 27
    aget-object v9, p0, v3

    .line 28
    .line 29
    aget-byte v9, v9, v6

    .line 30
    .line 31
    goto :goto_2

    .line 32
    :cond_1
    aget-object v9, p0, v6

    .line 33
    .line 34
    aget-byte v9, v9, v3

    .line 35
    .line 36
    :goto_2
    if-ne v9, v5, :cond_2

    .line 37
    .line 38
    add-int/lit8 v7, v7, 0x1

    .line 39
    .line 40
    goto :goto_3

    .line 41
    :cond_2
    if-lt v7, v8, :cond_3

    .line 42
    .line 43
    add-int/lit8 v7, v7, -0x2

    .line 44
    .line 45
    add-int/2addr v4, v7

    .line 46
    :cond_3
    const/4 v5, 0x1

    .line 47
    move v7, v5

    .line 48
    move v5, v9

    .line 49
    :goto_3
    add-int/lit8 v6, v6, 0x1

    .line 50
    .line 51
    goto :goto_1

    .line 52
    :cond_4
    if-lt v7, v8, :cond_5

    .line 53
    .line 54
    add-int/lit8 v7, v7, -0x2

    .line 55
    .line 56
    add-int/2addr v7, v4

    .line 57
    move v4, v7

    .line 58
    :cond_5
    add-int/lit8 v3, v3, 0x1

    .line 59
    .line 60
    goto :goto_0

    .line 61
    :cond_6
    return v4
.end method
