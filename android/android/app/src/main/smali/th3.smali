.class public final Lth3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lo43;


# instance fields
.field public a:Z

.field public b:Z

.field public c:Lcr0;

.field public final d:Lsh3;


# direct methods
.method public constructor <init>(Lsh3;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Lth3;->a:Z

    .line 6
    .line 7
    iput-boolean v0, p0, Lth3;->b:Z

    .line 8
    .line 9
    iput-object p1, p0, Lth3;->d:Lsh3;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final add(Ljava/lang/String;)Lo43;
    .locals 3

    .line 1
    iget-boolean v0, p0, Lth3;->a:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    iput-boolean v0, p0, Lth3;->a:Z

    .line 7
    .line 8
    iget-object v0, p0, Lth3;->c:Lcr0;

    .line 9
    .line 10
    iget-boolean v1, p0, Lth3;->b:Z

    .line 11
    .line 12
    iget-object v2, p0, Lth3;->d:Lsh3;

    .line 13
    .line 14
    invoke-virtual {v2, v0, p1, v1}, Lsh3;->a(Lcr0;Ljava/lang/Object;Z)Lex1;

    .line 15
    .line 16
    .line 17
    return-object p0

    .line 18
    :cond_0
    new-instance p0, Llm0;

    .line 19
    .line 20
    const-string p1, "Cannot encode a second value in the ValueEncoderContext"

    .line 21
    .line 22
    invoke-direct {p0, p1}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    throw p0
.end method

.method public final add(Z)Lo43;
    .locals 3

    .line 26
    iget-boolean v0, p0, Lth3;->a:Z

    if-nez v0, :cond_0

    const/4 v0, 0x1

    iput-boolean v0, p0, Lth3;->a:Z

    .line 27
    iget-object v0, p0, Lth3;->c:Lcr0;

    iget-boolean v1, p0, Lth3;->b:Z

    .line 28
    iget-object v2, p0, Lth3;->d:Lsh3;

    invoke-virtual {v2, v0, p1, v1}, Lsh3;->b(Lcr0;IZ)V

    return-object p0

    .line 29
    :cond_0
    new-instance p0, Llm0;

    const-string p1, "Cannot encode a second value in the ValueEncoderContext"

    .line 30
    invoke-direct {p0, p1}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 31
    throw p0
.end method
