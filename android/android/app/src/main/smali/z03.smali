.class public final Lz03;
.super Lm52;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final c:Lz03;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lz03;

    .line 2
    .line 3
    sget-object v1, La13;->a:La13;

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lm52;-><init>(Lrj1;)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lz03;->c:Lz03;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final d(Lq40;ILjava/lang/Object;)V
    .locals 2

    .line 1
    check-cast p3, Ly03;

    .line 2
    .line 3
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lm52;->b:Ll52;

    .line 7
    .line 8
    invoke-interface {p1, p0, p2}, Lq40;->a(Ll52;I)Leb0;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-interface {p0}, Leb0;->s()J

    .line 13
    .line 14
    .line 15
    move-result-wide p0

    .line 16
    invoke-static {p3}, Lk52;->c(Lk52;)V

    .line 17
    .line 18
    .line 19
    iget-object p2, p3, Ly03;->a:[J

    .line 20
    .line 21
    iget v0, p3, Ly03;->b:I

    .line 22
    .line 23
    add-int/lit8 v1, v0, 0x1

    .line 24
    .line 25
    iput v1, p3, Ly03;->b:I

    .line 26
    .line 27
    aput-wide p0, p2, v0

    .line 28
    .line 29
    return-void
.end method

.method public final e(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lx03;

    .line 2
    .line 3
    iget-object p0, p1, Lx03;->W:[J

    .line 4
    .line 5
    new-instance p1, Ly03;

    .line 6
    .line 7
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p0, p1, Ly03;->a:[J

    .line 11
    .line 12
    array-length p0, p0

    .line 13
    iput p0, p1, Ly03;->b:I

    .line 14
    .line 15
    const/16 p0, 0xa

    .line 16
    .line 17
    invoke-virtual {p1, p0}, Ly03;->b(I)V

    .line 18
    .line 19
    .line 20
    return-object p1
.end method

.method public final h()Ljava/lang/Object;
    .locals 1

    .line 1
    const/4 p0, 0x0

    .line 2
    new-array p0, p0, [J

    .line 3
    .line 4
    new-instance v0, Lx03;

    .line 5
    .line 6
    invoke-direct {v0, p0}, Lx03;-><init>([J)V

    .line 7
    .line 8
    .line 9
    return-object v0
.end method
