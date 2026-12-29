.class public final Lna0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lso2;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lh13;->b:Lh13;

    .line 5
    .line 6
    invoke-static {v0}, Lxi3;->a(Ljava/lang/Object;)Lso2;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    iput-object v0, p0, Lna0;->a:Lso2;

    .line 11
    .line 12
    return-void
.end method

.method public constructor <init>(I)V
    .locals 0

    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    new-array p1, p1, [I

    invoke-static {p1}, Lxi3;->a(Ljava/lang/Object;)Lso2;

    move-result-object p1

    iput-object p1, p0, Lna0;->a:Lso2;

    return-void
.end method


# virtual methods
.method public final a()Lpo2;
    .locals 0

    .line 1
    iget-object p0, p0, Lna0;->a:Lso2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lso2;->h()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lpo2;

    .line 8
    .line 9
    return-object p0
.end method

.method public final b(Lpo2;)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :cond_0
    iget-object v0, p0, Lna0;->a:Lso2;

    .line 5
    .line 6
    invoke-virtual {v0}, Lso2;->h()Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    move-object v2, v1

    .line 11
    check-cast v2, Lpo2;

    .line 12
    .line 13
    instance-of v3, v2, Lxa2;

    .line 14
    .line 15
    if-nez v3, :cond_3

    .line 16
    .line 17
    sget-object v3, Lh13;->b:Lh13;

    .line 18
    .line 19
    invoke-static {v2, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result v3

    .line 23
    if-nez v3, :cond_3

    .line 24
    .line 25
    instance-of v3, v2, Ll90;

    .line 26
    .line 27
    if-eqz v3, :cond_1

    .line 28
    .line 29
    iget v3, p1, Lpo2;->a:I

    .line 30
    .line 31
    move-object v4, v2

    .line 32
    check-cast v4, Ll90;

    .line 33
    .line 34
    iget v4, v4, Lpo2;->a:I

    .line 35
    .line 36
    if-le v3, v4, :cond_4

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_1
    instance-of v3, v2, Ljs0;

    .line 40
    .line 41
    if-nez v3, :cond_4

    .line 42
    .line 43
    instance-of p0, v2, Lkw1;

    .line 44
    .line 45
    if-eqz p0, :cond_2

    .line 46
    .line 47
    const-string p0, "This is a bug in DataStore. Please file a bug at: https://issuetracker.google.com/issues/new?component=907884&template=1466542"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-void

    .line 53
    :cond_2
    invoke-static {}, Lw41;->a()V

    .line 54
    .line 55
    .line 56
    return-void

    .line 57
    :cond_3
    :goto_0
    move-object v2, p1

    .line 58
    :cond_4
    invoke-virtual {v0, v1, v2}, Lso2;->g(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    move-result v0

    .line 62
    if-eqz v0, :cond_0

    .line 63
    .line 64
    return-void
.end method
