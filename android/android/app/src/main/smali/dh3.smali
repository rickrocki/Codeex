.class public final Ldh3;
.super Lqg3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final transient a0:[Ljava/lang/Object;

.field public final transient b0:Z

.field public final transient c0:I


# direct methods
.method public constructor <init>([Ljava/lang/Object;II)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Lwd1;-><init>(B)V

    .line 3
    .line 4
    .line 5
    iput-object p1, p0, Ldh3;->a0:[Ljava/lang/Object;

    .line 6
    .line 7
    iput-boolean p2, p0, Ldh3;->b0:Z

    .line 8
    .line 9
    iput p3, p0, Ldh3;->c0:I

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final get(I)Ljava/lang/Object;
    .locals 1

    .line 1
    iget v0, p0, Ldh3;->c0:I

    .line 2
    .line 3
    invoke-static {p1, v0}, Ll04;->c(II)V

    .line 4
    .line 5
    .line 6
    shl-int/lit8 p1, p1, 0x1

    .line 7
    .line 8
    iget-boolean v0, p0, Ldh3;->b0:Z

    .line 9
    .line 10
    add-int/2addr p1, v0

    .line 11
    iget-object p0, p0, Ldh3;->a0:[Ljava/lang/Object;

    .line 12
    .line 13
    aget-object p0, p0, p1

    .line 14
    .line 15
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    return-object p0
.end method

.method public final size()I
    .locals 0

    .line 1
    iget p0, p0, Ldh3;->c0:I

    .line 2
    .line 3
    return p0
.end method
