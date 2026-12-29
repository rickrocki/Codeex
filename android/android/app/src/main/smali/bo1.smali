.class public final Lbo1;
.super Lm52;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final c:Lbo1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lbo1;

    .line 2
    .line 3
    sget-object v1, Lho1;->a:Lho1;

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lm52;-><init>(Lrj1;)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lbo1;->c:Lbo1;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final d(Lq40;ILjava/lang/Object;)V
    .locals 2

    .line 1
    check-cast p3, Lao1;

    .line 2
    .line 3
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lm52;->b:Ll52;

    .line 7
    .line 8
    invoke-interface {p1, p0, p2}, Lq40;->u(Ll52;I)J

    .line 9
    .line 10
    .line 11
    move-result-wide p0

    .line 12
    invoke-static {p3}, Lk52;->c(Lk52;)V

    .line 13
    .line 14
    .line 15
    iget-object p2, p3, Lao1;->a:[J

    .line 16
    .line 17
    iget v0, p3, Lao1;->b:I

    .line 18
    .line 19
    add-int/lit8 v1, v0, 0x1

    .line 20
    .line 21
    iput v1, p3, Lao1;->b:I

    .line 22
    .line 23
    aput-wide p0, p2, v0

    .line 24
    .line 25
    return-void
.end method

.method public final e(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, [J

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    new-instance p0, Lao1;

    .line 7
    .line 8
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 9
    .line 10
    .line 11
    iput-object p1, p0, Lao1;->a:[J

    .line 12
    .line 13
    array-length p1, p1

    .line 14
    iput p1, p0, Lao1;->b:I

    .line 15
    .line 16
    const/16 p1, 0xa

    .line 17
    .line 18
    invoke-virtual {p0, p1}, Lao1;->b(I)V

    .line 19
    .line 20
    .line 21
    return-object p0
.end method

.method public final h()Ljava/lang/Object;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    new-array p0, p0, [J

    .line 3
    .line 4
    return-object p0
.end method
