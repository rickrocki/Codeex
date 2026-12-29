.class public abstract Lif1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static a:Landroid/content/Context;

.field public static b:Ljava/lang/Boolean;

.field public static final c:[Ljava/lang/String;

.field public static final d:[Ljava/lang/String;

.field public static final e:[Ljava/lang/String;

.field public static final f:[Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    const-string v0, "best fit"

    .line 2
    .line 3
    const-string v1, "lookup"

    .line 4
    .line 5
    filled-new-array {v0, v1}, [Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    sput-object v0, Lif1;->c:[Ljava/lang/String;

    .line 10
    .line 11
    const-string v0, "case"

    .line 12
    .line 13
    const-string v1, "variant"

    .line 14
    .line 15
    const-string v2, "base"

    .line 16
    .line 17
    const-string v3, "accent"

    .line 18
    .line 19
    filled-new-array {v2, v3, v0, v1}, [Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    sput-object v0, Lif1;->d:[Ljava/lang/String;

    .line 24
    .line 25
    const-string v0, "lower"

    .line 26
    .line 27
    const-string v1, "false"

    .line 28
    .line 29
    const-string v2, "upper"

    .line 30
    .line 31
    filled-new-array {v2, v0, v1}, [Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    sput-object v0, Lif1;->e:[Ljava/lang/String;

    .line 36
    .line 37
    const-string v0, "sort"

    .line 38
    .line 39
    const-string v1, "search"

    .line 40
    .line 41
    filled-new-array {v0, v1}, [Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    sput-object v0, Lif1;->f:[Ljava/lang/String;

    .line 46
    .line 47
    return-void
.end method

.method public static final a(Ljava/lang/String;)[B
    .locals 1

    .line 1
    :try_start_0
    const-string v0, "ASCII"

    .line 2
    .line 3
    invoke-static {v0}, Ljava/nio/charset/Charset;->forName(Ljava/lang/String;)Ljava/nio/charset/Charset;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, v0}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Ljava/io/UnsupportedEncodingException; {:try_start_0 .. :try_end_0} :catch_0

    .line 15
    .line 16
    .line 17
    return-object p0

    .line 18
    :catch_0
    move-exception p0

    .line 19
    const-string v0, "ASCII not found!"

    .line 20
    .line 21
    invoke-static {v0, p0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 22
    .line 23
    .line 24
    const/4 p0, 0x0

    .line 25
    return-object p0
.end method

.method public static final b(I[B[B)Z
    .locals 5

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    array-length v0, p2

    .line 5
    add-int/2addr v0, p0

    .line 6
    array-length v1, p1

    .line 7
    const/4 v2, 0x0

    .line 8
    if-gt v0, v1, :cond_2

    .line 9
    .line 10
    new-instance v0, Lof1;

    .line 11
    .line 12
    array-length v1, p2

    .line 13
    const/4 v3, 0x1

    .line 14
    sub-int/2addr v1, v3

    .line 15
    invoke-direct {v0, v2, v1, v3}, Lmf1;-><init>(III)V

    .line 16
    .line 17
    .line 18
    instance-of v1, v0, Ljava/util/Collection;

    .line 19
    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    move-object v1, v0

    .line 23
    check-cast v1, Ljava/util/Collection;

    .line 24
    .line 25
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-nez v1, :cond_3

    .line 30
    .line 31
    :cond_0
    invoke-virtual {v0}, Lmf1;->iterator()Ljava/util/Iterator;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    :cond_1
    move-object v1, v0

    .line 36
    check-cast v1, Lnf1;

    .line 37
    .line 38
    iget-boolean v4, v1, Lnf1;->Y:Z

    .line 39
    .line 40
    if-eqz v4, :cond_3

    .line 41
    .line 42
    invoke-virtual {v1}, Lnf1;->nextInt()I

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    add-int v4, p0, v1

    .line 47
    .line 48
    aget-byte v4, p1, v4

    .line 49
    .line 50
    aget-byte v1, p2, v1

    .line 51
    .line 52
    if-eq v4, v1, :cond_1

    .line 53
    .line 54
    :cond_2
    return v2

    .line 55
    :cond_3
    return v3
.end method
