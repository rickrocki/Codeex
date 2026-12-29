.class public final Ln01;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final q:Lci2;

.field public static final r:Lci2;


# instance fields
.field public final a:Landroid/content/res/Resources;

.field public b:I

.field public c:F

.field public d:Landroid/graphics/drawable/Drawable;

.field public e:Lai2;

.field public f:Landroid/graphics/drawable/Drawable;

.field public g:Lai2;

.field public h:Landroid/graphics/drawable/Drawable;

.field public i:Lai2;

.field public j:Landroid/graphics/drawable/Drawable;

.field public k:Lai2;

.field public l:Lai2;

.field public m:Landroid/graphics/drawable/Drawable;

.field public n:Ljava/util/List;

.field public o:Landroid/graphics/drawable/StateListDrawable;

.field public p:Lrg2;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lci2;->d:Lci2;

    .line 2
    .line 3
    sput-object v0, Ln01;->q:Lci2;

    .line 4
    .line 5
    sget-object v0, Lci2;->c:Lci2;

    .line 6
    .line 7
    sput-object v0, Ln01;->r:Lci2;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/res/Resources;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ln01;->a:Landroid/content/res/Resources;

    .line 5
    .line 6
    const/16 p1, 0x12c

    .line 7
    .line 8
    iput p1, p0, Ln01;->b:I

    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    iput p1, p0, Ln01;->c:F

    .line 12
    .line 13
    const/4 p1, 0x0

    .line 14
    iput-object p1, p0, Ln01;->d:Landroid/graphics/drawable/Drawable;

    .line 15
    .line 16
    sget-object v0, Ln01;->q:Lci2;

    .line 17
    .line 18
    iput-object v0, p0, Ln01;->e:Lai2;

    .line 19
    .line 20
    iput-object p1, p0, Ln01;->f:Landroid/graphics/drawable/Drawable;

    .line 21
    .line 22
    iput-object v0, p0, Ln01;->g:Lai2;

    .line 23
    .line 24
    iput-object p1, p0, Ln01;->h:Landroid/graphics/drawable/Drawable;

    .line 25
    .line 26
    iput-object v0, p0, Ln01;->i:Lai2;

    .line 27
    .line 28
    iput-object p1, p0, Ln01;->j:Landroid/graphics/drawable/Drawable;

    .line 29
    .line 30
    iput-object v0, p0, Ln01;->k:Lai2;

    .line 31
    .line 32
    sget-object v0, Ln01;->r:Lci2;

    .line 33
    .line 34
    iput-object v0, p0, Ln01;->l:Lai2;

    .line 35
    .line 36
    iput-object p1, p0, Ln01;->m:Landroid/graphics/drawable/Drawable;

    .line 37
    .line 38
    iput-object p1, p0, Ln01;->n:Ljava/util/List;

    .line 39
    .line 40
    iput-object p1, p0, Ln01;->o:Landroid/graphics/drawable/StateListDrawable;

    .line 41
    .line 42
    iput-object p1, p0, Ln01;->p:Lrg2;

    .line 43
    .line 44
    return-void
.end method


# virtual methods
.method public final a()Lm01;
    .locals 3

    .line 1
    iget-object v0, p0, Ln01;->n:Ljava/util/List;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, Landroid/graphics/drawable/Drawable;

    .line 20
    .line 21
    const-string v2, "Overlay drawable cannot be null"

    .line 22
    .line 23
    invoke-static {v1, v2}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    new-instance v0, Lm01;

    .line 28
    .line 29
    invoke-direct {v0, p0}, Lm01;-><init>(Ln01;)V

    .line 30
    .line 31
    .line 32
    return-object v0
.end method
