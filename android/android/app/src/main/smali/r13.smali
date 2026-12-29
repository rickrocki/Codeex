.class public final Lr13;
.super Li70;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final Y:Lr13;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lr13;

    .line 2
    .line 3
    invoke-direct {v0}, Li70;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lr13;->Y:Lr13;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final N(Lg70;Ljava/lang/Runnable;)V
    .locals 0

    .line 1
    sget-object p0, Lec0;->Z:Lec0;

    .line 2
    .line 3
    const/4 p1, 0x1

    .line 4
    iget-object p0, p0, Lec0;->Y:Lo70;

    .line 5
    .line 6
    invoke-virtual {p0, p2, p1}, Lo70;->e(Ljava/lang/Runnable;Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final T(ILjava/lang/String;)Li70;
    .locals 1

    .line 1
    invoke-static {p1}, Lli3;->a(I)V

    .line 2
    .line 3
    .line 4
    sget v0, Lew2;->d:I

    .line 5
    .line 6
    if-lt p1, v0, :cond_1

    .line 7
    .line 8
    if-eqz p2, :cond_0

    .line 9
    .line 10
    new-instance p1, Lqu1;

    .line 11
    .line 12
    invoke-direct {p1, p0, p2}, Lqu1;-><init>(Li70;Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    return-object p1

    .line 16
    :cond_0
    return-object p0

    .line 17
    :cond_1
    invoke-super {p0, p1, p2}, Li70;->T(ILjava/lang/String;)Li70;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "Dispatchers.IO"

    .line 2
    .line 3
    return-object p0
.end method
